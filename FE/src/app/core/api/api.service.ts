import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export type ApiParams = Record<string, string | number | boolean | readonly string[]>;

/** The only class that uses HttpClient. Paths start with a slash: get('/products'). */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  get<T>(path: string, params: ApiParams = {}): Observable<T> {
    return this.http.get<T>(toUrl(path), { params: toHttpParams(params) });
  }

  post<T>(path: string, body: unknown): Observable<T> {
    return this.http.post<T>(toUrl(path), body);
  }

  patch<T>(path: string, body: unknown): Observable<T> {
    return this.http.patch<T>(toUrl(path), body);
  }

  delete<T>(path: string): Observable<T> {
    return this.http.delete<T>(toUrl(path));
  }
}

function toUrl(path: string): string {
  return `${environment.apiUrl}${path}`;
}

/** Leaves out empty values; lists repeat the key (docs/api-contract.md). */
function toHttpParams(params: ApiParams): HttpParams {
  const filled = Object.entries(params).filter(([, value]) => value !== '');
  return new HttpParams({ fromObject: Object.fromEntries(filled) });
}
