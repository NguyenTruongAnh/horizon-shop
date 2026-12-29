# API contract (frontend and backend)
Shared by FE and BE: change it here first, then in the code of both sides.
Provisional until the ASP.NET Core API exists; the FE mock data follows it.
Product fields and their meaning: docs/business.md.

- JSON in camelCase; dates in ISO 8601.
- Lists: PagedResult<T> = { items, page, pageSize, totalCount }
- Errors: ProblemDetails { type, title, status, detail, errors? }
  where errors is { field: string[] } for validation.
- Product query: q, category, brand, series, grade, status, sort, page, pageSize
  Several values repeat the key: brand=bandai&brand=kotobukiya. brand and series
  use slugs; grade is lowercase (hg).
- Filter options (brands and series) come from the API, not from code.
- ProductImage includes width and height.
- The API runs on its own server: it must allow the frontend origin with CORS,
  and never use * together with cookies.
