import {
  FetchBackend,
  HttpErrorResponse,
  HttpEvent,
  HttpParams,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { Observable, delay, of, switchMap, throwError, timer } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface MockRoute {
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  /** Path after apiUrl: /products or /products/:slug. The first match answers. */
  path: string;
  /** Undefined answers 404. */
  respond: (params: HttpParams, pathParams: Record<string, string>) => unknown;
}

export const MOCK_ROUTES = new InjectionToken<readonly MockRoute[]>('MOCK_ROUTES');

const DELAY_MS = 300;
const SLOW_DELAY_MS = 4000;
/** A value such as mock:500 forces that error: /products?q=mock:500, /products/mock:500. */
const FORCED_ERROR = /^mock:(\d{3})$/;
/** A param with this value is ignored, but the answer is slow. */
const SLOW = 'mock:slow';

/**
 * Answers API requests from mock data. It takes the place of the network, after
 * every interceptor, so the HTTP transfer cache works as with the real API.
 */
@Injectable()
export class MockBackend extends FetchBackend {
  private readonly routes = inject(MOCK_ROUTES);

  override handle(request: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
    if (!request.url.startsWith(environment.apiUrl)) {
      return super.handle(request);
    }
    const path = request.url.slice(environment.apiUrl.length);
    const forcedStatus = findForcedStatus(path, request.params);
    if (forcedStatus) {
      return failWith(forcedStatus, request.url);
    }
    const slowKey = request.params.keys().find((key) => request.params.get(key) === SLOW);
    const params = slowKey ? request.params.delete(slowKey) : request.params;
    const body = this.respond(request.method, path, params);
    if (body === undefined) {
      return failWith(404, request.url);
    }
    return of(new HttpResponse({ status: 200, url: request.url, body })).pipe(
      delay(slowKey ? SLOW_DELAY_MS : DELAY_MS),
    );
  }

  private respond(method: string, path: string, params: HttpParams): unknown {
    for (const route of this.routes) {
      const pathParams = route.method === method ? matchPath(route.path, path) : undefined;
      if (pathParams) {
        return route.respond(params, pathParams);
      }
    }
    return undefined;
  }
}

/** The values of :name segments, or undefined when the path does not match. */
function matchPath(pattern: string, path: string): Record<string, string> | undefined {
  const names = pattern.split('/');
  const values = path.split('/').map(decodeURIComponent);
  const isMatch =
    names.length === values.length &&
    names.every((name, index) => name.startsWith(':') || name === values[index]);
  if (!isMatch) {
    return undefined;
  }
  const pairs = names.map((name, index) => [name, values[index]]);
  return Object.fromEntries(
    pairs.filter(([name]) => name.startsWith(':')).map(([name, value]) => [name.slice(1), value]),
  );
}

function findForcedStatus(path: string, params: HttpParams): number | undefined {
  const values = [
    ...path.split('/').map(decodeURIComponent),
    ...params.keys().flatMap((key) => params.getAll(key) ?? []),
  ];
  const match = values.map((value) => FORCED_ERROR.exec(value)).find(Boolean);
  return match ? Number(match[1]) : undefined;
}

function failWith(status: number, url: string): Observable<never> {
  const error = { type: 'about:blank', title: 'Mock error', status, detail: '' };
  return timer(DELAY_MS).pipe(
    switchMap(() => throwError(() => new HttpErrorResponse({ status, url, error }))),
  );
}
