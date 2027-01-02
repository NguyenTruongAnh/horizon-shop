# Work log
What was done on each day, newest first. Details are in the git history; the
remaining steps are in docs/FE/plan.md.

## 2027-01-02
- Redesigned the guide and manufacturers pages, on feat/guide-redesign. The comparison of the
  three kinds and the size of the Gundam grades stay, as the owner likes them.
  - Guide: contents with pictures, a capsule machine for other kinds, common words as a
    building manual, and three ways to start at the end. Our own drawings.
  - Manufacturers: a plain list of names, one photo and a short text. The owner turned down a
    shelf of 3D boxes: simple and quiet fits the site better.
    On phones and tablets every brand is a row with a photo that opens below its own name;
    the owner turned down a select and a row of buttons to swipe.
  - The same switch on top of both pages, instead of a text link.
- Review of both pages with /review-ui, all 10 points fixed. Tests, lint, format and build
  pass; looked at in a browser at 360, 768 and 1280px, in Vietnamese and English.
- Not checked: keyboard use, a slow network, a real phone. The initial bundle is 5 kB over
  its 500 kB warning.
- Merged feat/guide-redesign into main.

Next: the owner decides between steps 10 and 11, which are on hold.
Waiting for the owner: the real phone, Zalo and Facebook links (core/config/contact.config.ts).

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
- Pushed everything above to main.
- Step 8 and design review, part 2, on feat/product-detail: product detail page
  with gallery, zoom, specs, description and related products; canonical URL, share
  tags and structured data; HTTP 404 for unknown products; contact dialog with
  image, price and phone number; "view products" on the 404 page.
- Added the review-ui skill: /review-ui looks at the running site as a customer and
  as a web designer, and proposes fixes. It never starts by itself.
- Design review of the detail page, all 12 points fixed: the dialog and the image say
  clearly when a product is sold out, name first on phones, larger image and even
  columns on desktop, description in two columns, small related cards on tablets,
  visible keyboard focus, no zoom on broken images.
- Code review of the product feature, all 8 points fixed: the zoom view never stays
  open on another page, the marked thumbnail always matches the image, a failed load
  has its own page title and a retry that shows progress and reloads the related
  products, related cards keep their size on tablets. The filter options moved to
  GET /product-filters, so they cannot clash with a product address.
- Split the related products and the loading skeleton out of the detail page, which was
  close to the 8 kB CSS limit.
- Merged feat/product-detail into main.
- Step 9, on feat/home-contact: home page (banner with our own drawing, 6 newest and
  6 featured products), contact page, contact channels in the footer. Contact details stay
  placeholders for now.
- Review of all pages, first fixes: the contact dialog asks to copy the product link
  first, price slider, filters applied together with a button, no product in both home lists, a link to all products beside each
  list, longer names on cards, a Facebook icon. The catalog menu no longer opens or
  closes by itself while filtering. Decided not to do for now: looser search, trust
  information, pre-order date and deposit.
- New way of working: while building, only the change is made; all checks run when the
  owner asks. /review-ui asks which pages to look at.
- Merged feat/home-contact into main.
- Step 9b, on feat/guide: guide page (kinds of products, Gundam grades, scales, common
  words) and manufacturers page (/brands), linked from the guide and the footer. After a
  review by the owner both became interactive: try-out demos, a size comparison and a shelf
  of boxes. Merged into main; tests, lint and
  build pass, not looked at in a browser by Claude.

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
