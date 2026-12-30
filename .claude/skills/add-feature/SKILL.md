---
name: add-feature
description: Builds a new page, feature or component in the Horizon Angular frontend following project conventions. Use when asked to add or change a screen, feature folder, component or service under FE/.
---

# Add a feature

1. Read docs/business.md and FE/CLAUDE.md (paths from the repo root).
2. Read the topic files in docs/FE/ that the task touches. Always read
   code-quality.md and i18n.md, style.md for any visible UI, and the feature's own CLAUDE.md if it has one.
3. State the files you will create or change. Ask if a rule is missing or
   two rules conflict.
4. Build in this order: model, mock data, api/service, components, route,
   translation keys (vi and en), tests.
5. Tell the owner where to look. Do not take screenshots or run checks yourself.
6. Only when the owner asks for the full check: npm run lint, npm test and npm run
   build in FE/; 360px, 768px and 1280px, keyboard use, loading, empty and error states.
7. Update the docs when a rule or business behavior changed.
8. Commit only when the owner asks, following docs/git.md.
9. Report what was done, what was verified and what was not.
