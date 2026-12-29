# Backend
Status: not started. This file only lists what is already decided; add one file
per topic when the work begins, as in docs/FE/.

## Decided
- ASP.NET Core Web API on its own server, separate from the Node SSR server.
- Follows docs/api-contract.md.
- CORS allows the frontend origin only; never * together with cookies.
- Enforces every permission itself: frontend checks are for UX only.
- Later: validates the 4:5 ratio of uploaded product images and generates smaller
  sizes (docs/business.md, Product images).

## Undecided: ask before choosing
- .NET version, project structure, data access library.
- Login and token storage; an HttpOnly cookie is preferred (docs/FE/auth.md).
- Image storage, hosting.
