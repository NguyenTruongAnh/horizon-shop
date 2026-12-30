# Products
Business rules: docs/business.md (from repo root).

## Detail page, top to bottom
1. Breadcrumb
2. Gallery | badge, name (above the gallery on phones), price, buy button, copy link, specs (brand, series, grade,
   scale, category; each links to the filtered list, except the scale)
3. Description (full width)
4. Related products
5. Link to all products, so the page never ends without a next step

## Description
- Markdown: render as described in docs/FE/libraries.md (sanitized by Angular).
- Collapse when long (render-markdown.ts), with "Xem thêm"; keep the content in the
  HTML. Headings start at h3, below the section title.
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
