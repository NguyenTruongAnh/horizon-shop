# Build plan
Finish and verify each step before the next. Ask before going beyond a step.
Commit only when the owner asks (docs/git.md).

0. (done) Node: Angular 22 needs ^22.22.3, ^24.15.0 or >=26. Run git init and add a
   .gitignore.
1. (done) Create the Angular 22 project in FE/ with SSR, keep existing files. Set up
   lint, Prettier, tests, angular.json schematics and the development, mock and
   production configurations (docs/FE/api.md). Confirm rxResource with SSR.
2. (done) Tokens, fonts, i18n, preferences.
3. (done) Layout (header, footer), routing, 404. Still to add with their pages:
   /login and /forbidden (step 10).
4. (done) core: ApiService, mock data. The auth and error interceptors moved to
   step 10, which brings what they need.
5. (done) shared: product-image, skeleton, empty and error states.
6. (done) Product card and contact dialog.
7. (done) Product list page.
8. (done) Product detail page, canonical URL and Open Graph tags.
9. (done) Home and contact pages, contact channels in the footer.
9b. (done) Guide page (/guide) and a page about the manufacturers (/brands).
10. core/auth: guards, permission directive, auth and error interceptors.
11. Playwright flows, accessibility and performance check on the mock build.
