# Horizon
Website showcasing model kits, figures and action figures (Bandai, Kotobukiya, ...).
Angular frontend in FE/: server-rendered first load (SSR), then client-side
navigation (CSR).
No backend yet: the frontend runs on mock data, locally only (no deployment
yet). The backend will be an ASP.NET Core Web API on its own server, probably
with MySQL (not final).

## Read first
- Business, pages, data: docs/business.md
- Frontend rules: FE/CLAUDE.md
- Build order: docs/plan.md
- Before any commit: docs/git.md (required)

## Principles
- Ask before acting when a requirement is unclear or conflicts with these docs.
- Do not add features outside the scope.
- Update docs/business.md when business rules change.
- Write code, comments and docs in English. UI text comes from translation keys (vi, en); see FE/docs/i18n.md.
- Code must be readable, scalable and maintainable (FE/docs/code-quality.md).
