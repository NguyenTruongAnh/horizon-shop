# Testing
- Unit and component tests: Vitest (Angular default), *.spec.ts next to the file.
- End to end: Playwright for browse, filter, detail and contact flows,
  at mobile and desktop widths. Runs on the mock build with SSR (api.md).
- SSR checks: the raw HTML of a product page contains the product name; an
  unknown slug returns HTTP 404.
- Must test: services, guards, interceptors, permission directive,
  status-to-button mapping, form validation rules, matching i18n keys.
- Test behavior, not implementation details.
- A bug fix comes with a test that fails without it.
