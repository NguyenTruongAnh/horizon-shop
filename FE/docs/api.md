# API layer

## Environment (ng generate environments)
- environment.ts (production), environment.development.ts, environment.mock.ts.
- Keys: production, apiUrl. Never put secrets here.
- apiUrl is an absolute URL, used by both the SSR server and the browser.

| Build configuration | Optimized | Mock data |
|---|---|---|
| development | no | yes, until the backend exists |
| mock | yes | yes; for e2e and performance checks |
| production | yes | no |
- core/api/mock.providers.ts exports an empty list. The development and mock
  configurations swap it for the mock version with fileReplacements in
  angular.json, so mock code (interceptor, data, mock user) never reaches a
  production build. Do not choose mocks with a runtime flag.

## ApiService (core/api/api.service.ts)
The only class that injects HttpClient, except the i18n loader (core/i18n/).
Prefixes environment.apiUrl.
  get<T>(path, params?)   post<T>(path, body)
  patch<T>(path, body)    delete<T>(path)
All return Observable<T>.

## Where endpoints live
- Feature endpoints: features/<name>/services/<name>.api.ts
- Endpoints used by 2+ features: core/api/common.api.ts
- Components call a feature service or api class, never ApiService directly.

## Interceptors (functional, registered in app.config.ts, this order)
1. auth: attach credentials, only to endpoints that need login.
2. error: central handling.
3. mock: comes from mock.providers.ts; returns mock responses on both the server
   and the browser.
- All three ignore requests that do not go to apiUrl.
- Public endpoints (products) are sent without credentials: Angular does not
  put credentialed requests in the transfer cache, so the browser would fetch
  the same data twice.

## Error handling
| Status | Action |
|---|---|
| 401 | clear session; on a protected route go to /login?returnUrl=... (once); on a public page stay |
| 403 | go to /forbidden |
| 404 | let the page show its not-found state and set the HTTP status (seo.md) |
| 400, 422 | return field errors to the form |
| 0, 5xx | reads (GET): the page shows a retry state, no toast; writes: toast |
- Always rethrow so callers can stop loading.
- Do not repeat this handling in components.
- Login requests are excluded from the 401 redirect.

## Mock data
- Data in features/<name>/mocks/. Same models and URLs as the real API.
- Add a small delay; allow forcing errors (401, 500) for testing.
- Switching to the real backend must only change the environment files and the
  fileReplacements entry.
- Response shapes are provisional until the backend contract exists.

## Contract (to agree with the ASP.NET Core API)
- JSON in camelCase; dates in ISO 8601.
- Lists: PagedResult<T> = { items, page, pageSize, totalCount }
- Errors: ProblemDetails { type, title, status, detail, errors? }
  where errors is { field: string[] } for validation.
- Product query: q, category, brand, series, status, sort, page, pageSize
  Several values repeat the key: brand=bandai&brand=kotobukiya. brand and series
  use slugs.
- Filter options (brands and series) come from the API, not from code.
- ProductImage includes width and height.
- The API runs on its own server: it must allow the frontend origin with CORS,
  and never use * together with cookies.
- Do not show server detail text to users; map errors to translation keys.

## Requests
- Api classes return Observables. Pages read them with rxResource, which cancels
  stale requests and exposes loading and error as signals (stable since v22;
  checked with SSR, transfer cache and HTTP 404).
- Search: debounce 300ms.
- Avoid repeating the same request on server and client (HTTP transfer cache).
