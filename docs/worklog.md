# Work log
What was done on each day, newest first. Details are in the git history; the
remaining steps are in docs/FE/plan.md.

## 2026-12-30
- Fixed the catalog menu so it reads the filters in the URL correctly:
  - Understands several values per filter, and ignores an unknown status or
    category.
  - No longer marks "All products" during a search or a status filter.
  - Opens the group of the current filters instead of always falling back to
    Gundam, and keeps a group opened by hand during a search.
- Wrote these menu rules in docs/business.md.
- Added tests for the product list page.
- Started this work log.
- Step 4: API service and 30 mock products with real names and photos.
- Step 5 and 6: product image, loading, empty and error states, product card and
  contact dialog.
- Step 7: product list page with search, filters, sort and pagination.
- Product cards with an open, asymmetric frame colored by status, and a branded
  loading indicator for slow loads.
- Design review, part 1 (product list): folding filters, active filters above the
  products, quieter cards (outlined button, dark price, badge only for
  exceptions), side panels that match the cards, search text kept in the header,
  unknown filter values ignored. Next parts: detail page and contact dialog, then
  home, contact page, footer and 404.

Next: step 8 of docs/FE/plan.md (product detail page). Waiting for the owner: the
real phone, Zalo and Facebook links (features/contact/config/contact.config.ts).

## 2026-12-29
- Wrote the project docs: business rules, frontend rules, git rules, API
  contract, and first notes for the backend and database.
- Step 0 and 1: created the Angular 22 project with SSR, lint, formatting, tests
  and the development, mock and production configurations.
- Step 2: design tokens, self-hosted fonts, Vietnamese and English, saved
  language choice.
- Step 3: header, footer, mobile menu, routing and the 404 page.
- Defined the model kit runner design and applied it to the header and menus.
- Added the catalog menu to the product page, ahead of step 7. Its entries only
  change the URL until the mock data and the product list exist.
