# Git rules
Apply to the whole repo (FE, later BE, docs).

## When to commit
- One commit = one complete, working change: a feature, a fix, a refactor or a
  docs update. Never mix unrelated changes.
- Commit as soon as such a piece is finished and verified. Split a large feature
  into several commits that each build and make sense alone.
- Before committing code: lint, tests and build pass (see "Done means" in
  FE/CLAUDE.md). Unfinished work stays on its branch.
- Tests, translations and docs go in the same commit as the change they cover.

## Message
Conventional Commits, in English:

  <type>(<scope>): <summary>

  <body>

  <footer>

| Type | Use for |
|---|---|
| feat | new behavior for users |
| fix | a bug fix |
| refactor | code change without behavior change |
| perf | faster, same behavior |
| style | formatting only (not CSS changes) |
| test | tests only |
| docs | documentation only |
| build | dependencies, build configuration |
| chore | other maintenance |

- Scope: the feature or area, optional: product, home, contact, auth, api, i18n,
  layout, shared, git.
- Summary: imperative ("add", not "added"), lowercase, no final period, at most
  72 characters. Say what changed, not "update code" or "fix bug".
- Body: required for feat, fix, refactor and perf. Say what was done and why, as
  short bullets, wrapped at 72 characters. Mention anything left undone.
- Footer: BREAKING CHANGE: <what to do>, Closes #12, Co-Authored-By.

Example:

  feat(product): add filters to the product list

  - Filter by category, brand, series and status; several values each
  - Keep filters in query params so a filtered list can be shared
  - Go back to page 1 when a filter changes
  - Not done yet: filter drawer on mobile

## Branches
- main always builds. Small docs or config changes may go directly to main.
- Each feature or plan step gets a branch: feat/product-list,
  fix/contact-dialog-focus. Merge into main when it is done, then delete it.

## Safety
- Review git status and git diff --staged before every commit; stage only files
  that belong to the change.
- Never commit secrets, .env files, node_modules or build output. The repo is
  public. A leaked secret must be revoked: deleting it from git is not enough.
- Never rewrite pushed history (force push, amend, rebase). Undo with git revert.
- Do not skip hooks (--no-verify).
- Claude commits, pushes, merges into main and opens pull requests only when the
  owner asks, even when a step or feature is finished.
