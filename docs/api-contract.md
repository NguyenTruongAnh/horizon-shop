# API contract (frontend and backend)
Shared by FE and BE: change it here first, then in the code of both sides.
Provisional until the ASP.NET Core API exists; the FE mock data follows it.
Product fields and their meaning: docs/business.md.

- JSON in camelCase; dates in ISO 8601.
- Lists: PagedResult<T> = { items, page, pageSize, totalCount }
- Errors: ProblemDetails { type, title, status, detail, errors? }
  where errors is { field: string[] } for validation.
- Product query: q, category, brand, series, grade, status, price, sort, page, pageSize
  Several values repeat the key: brand=bandai&brand=kotobukiya. brand and series
  use slugs; grade is lowercase (hg). price is one range in VND, from-to, both
  included: 500000-1000000, or 2000000- without an upper end.
- Unknown filter values are ignored, not an error: brand=nope alone returns every
  product. /product-filters lists every value the API knows, also those without
  products now, so the frontend can tell which ones are ignored.
- featured=true returns only featured products (home page).
- sort: newest (default), price_asc, price_desc.
- A page past the end returns the last page; the page field says which one.
- Endpoints: GET /products -> PagedResult<Product>;
  GET /product-filters -> { brands, series, grades, maxPrice }, where brands and
  series are { slug, name }[] sorted by name and grades are names (HG).
- Nothing but a slug follows /products/, so no product can have the address of
  another endpoint.
- GET /products/{slug} -> Product, or 404.
- GET /products/{slug}/related -> Product[], at most 4, in the order of business.md
  (Listing); 404 for an unknown slug.
- Filter options (brands, series and grades) come from the API, not from code.
- ProductImage includes width and height.
- The API runs on its own server: it must allow the frontend origin with CORS,
  and never use * together with cookies.
