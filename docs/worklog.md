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

Next: step 4 of docs/FE/plan.md (ApiService, interceptors, mock data).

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
