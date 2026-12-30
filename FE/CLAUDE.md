# Horizon frontend (Angular 22)
Read docs/business.md before building a feature.

Paths to docs are from the repo root.

## Commands (run in FE/)
- npm start | npm run build | npm test | npm run lint | npm run format:check
- npm run build:mock, then npm run serve:ssr: optimized build on port 4000
- npm run mock:images: product photos for local development, once after cloning
- npm run e2e (added in step 11 of docs/FE/plan.md)
- Install with npm ci. Node version: .nvmrc.

## Read when needed
- Writing or reviewing any code: docs/FE/code-quality.md (required)
- Tests: docs/FE/testing.md
- Language and theme choice: docs/FE/preferences.md
- Routes, rendering, SEO: docs/FE/seo.md
- Any visible UI (design language, colors, logo, cards): docs/FE/style.md (required)
- Layout, images, loading, responsive: docs/FE/ux.md
- HTTP, environment, mock data, errors: docs/FE/api.md
- Request and response formats: docs/api-contract.md
- Login and permissions: docs/FE/auth.md
- Any user-visible text: docs/FE/i18n.md (required)
- Forms and state: docs/FE/forms-state.md
- Product pages: FE/src/app/features/product/CLAUDE.md

- UI libraries, icons, animation: docs/FE/libraries.md

## Stack
- Standalone components, signals, TypeScript strict, zoneless, @if/@for.
- OnPush is the default since v22: do not declare it, do not use Eager.
- SSR for the first load, then CSR navigation (@angular/ssr). SCSS.

## Structure
src/
  environments/
  app/
    core/        # api/, auth/, layout/, error/, i18n/, preferences/, seo/
    shared/      # business-free components, pipes, directives
    features/
      <name>/       # product, home, contact, guide
        pages/ components/ services/ models/ mocks/
        <name>.routes.ts
    app.config.ts
    app.routes.ts

## Placement
- Default: features/<name>/components/.
- Move to shared/ only when at least 2 features need the same behavior and
  it holds no business logic. Ask me first.
- shared/ calls no APIs and never imports from features/.
- A feature may import another feature only through its public-api.ts
  (e.g. home uses ProductCardComponent and ProductApi from product).
  No deep imports, no cycles.

## While building
- Only make the change; the owner looks at it in the browser. No screenshots, browser
  checks, tests, lint or build.
- Run the full checks below when the owner asks for them, once the feature is finished.
  Until then, say that the change is unchecked.

## Done means (full check, when the owner asks)
- npm run lint, npm run format:check, npm test and npm run build pass.
- No hard-coded UI text; new keys exist in vi.json and en.json.
- Checked at 360px, 768px, 1280px: no horizontal scroll, no broken layout.
- No layout shift on a slow network.
- No hydration errors in the browser console.
- npm run e2e passes when a main flow changed (browse, filter, detail, contact).
