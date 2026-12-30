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
  /** Path after apiUrl, for example /products. */
  path: string;
  respond: (params: HttpParams) => unknown;
}

export const MOCK_ROUTES = new InjectionToken<readonly MockRoute[]>('MOCK_ROUTES');

const DELAY_MS = 300;
const SLOW_DELAY_MS = 4000;
/** A param value such as mock:500 forces that error: /products?q=mock:500. */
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
    const forcedStatus = findForcedStatus(request.params);
    if (forcedStatus) {
      return failWith(forcedStatus, request.url);
    }
    const path = request.url.slice(environment.apiUrl.length);
    const route = this.routes.find((item) => item.method === request.method && item.path === path);
    if (!route) {
      return failWith(404, request.url);
    }
    const slowKey = request.params.keys().find((key) => request.params.get(key) === SLOW);
    const params = slowKey ? request.params.delete(slowKey) : request.params;
    const body = route.respond(params);
    return of(new HttpResponse({ status: 200, url: request.url, body })).pipe(
      delay(slowKey ? SLOW_DELAY_MS : DELAY_MS),
    );
  }
}

function findForcedStatus(params: HttpParams): number | undefined {
  const values = params.keys().flatMap((key) => params.getAll(key) ?? []);
  const match = values.map((value) => FORCED_ERROR.exec(value)).find(Boolean);
  return match ? Number(match[1]) : undefined;
}

function failWith(status: number, url: string): Observable<never> {
  const error = { type: 'about:blank', title: 'Mock error', status, detail: '' };
  return timer(DELAY_MS).pipe(
    switchMap(() => throwError(() => new HttpErrorResponse({ status, url, error }))),
  );
}
