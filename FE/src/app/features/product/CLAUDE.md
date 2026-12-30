# Products
Business rules: docs/business.md (from repo root).

## Detail page, top to bottom
1. Breadcrumb
2. Gallery | badge, name, brand/grade/scale, price, buy button, copy link, specs
3. Description (full width)
4. Related products

## Description
- Markdown: render as described in docs/FE/libraries.md (sanitized by Angular).
- Collapse when long, with "Xem thêm"; keep the content in the HTML.
- Hide the block when empty.

## SEO
- Each product sets title, meta description and share image.

## Model
Fields: docs/business.md. Once written, the files in models/ are the source of
truth for types. ProductStatus and ProductCategory are unions of the API values.

## List page
- Catalog menu: config/catalog-menu.ts holds every entry; the filters use the
  query param names. Entries: docs/business.md.
- The page turns query params into ProductFilters (models/), where each filter
  is a list. Read filters from there, not from the raw params.

- Status texts and looks: config/product-status.ts only.
- Search, filters (drawer below 1024px), sort, grid of cards, pagination.
- State lives in query params.
