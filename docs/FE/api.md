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
  configurations swap it for mock.providers.mock.ts with fileReplacements in
  angular.json, so mock code (backend, data, mock user) never reaches a
  production build. Do not choose mocks with a runtime flag.

## ApiService (core/api/api.service.ts)
The only class that injects HttpClient. Prefixes environment.apiUrl.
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
- Both ignore requests that do not go to apiUrl. They come with core/auth (step 10
  of plan.md): until then nothing needs a session, /forbidden or a toast.
- Mock data is not an interceptor: MockBackend replaces the network behind every
  interceptor, on the server and in the browser. Angular's transfer cache is the
  last interceptor, so a mock interceptor would bypass it.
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
- Each feature lists its MockRoute items; mock.providers.mock.ts registers them.
- Responses take 300ms. A param value mock:<status> forces an error:
  /products?q=mock:500; so does a path segment: /products/mock:500. The value mock:slow makes an answer take 4 seconds.
- Photos: npm run mock:images downloads them to FE/mock-images/ (ignored by git,
  served at /mock by the development and mock builds only). Sources and authors:
  features/product/mocks/product-images.json (slug, slug-2, slug-3... for more
  photos of one product). Without them cards show the
  fallback.
- Switching to the real backend must only change the environment files and the
  fileReplacements entry.
- Response shapes are provisional until the backend contract exists.

## Contract with the backend
- docs/api-contract.md: formats, query params and errors.
- Do not show server detail text to users; map errors to translation keys.

## Requests
- Api classes return Observables. Pages read them with rxResource, which cancels
  stale requests and exposes loading and error as signals (stable since v22;
  checked with SSR, transfer cache and HTTP 404). Give each one an id, unique in
  the app: it carries the server's data into hydration, without a loading flash.
- Search: debounce 300ms.
- Avoid repeating the same request on server and client (HTTP transfer cache).
