# Documentation map

| Where | What | Read it when |
|---|---|---|
| docs/business.md | Business rules, pages, product data | always |
| docs/api-contract.md | Agreement between FE and BE | touching any endpoint or mock data |
| docs/git.md | Commits, branches, safety | before a commit |
| docs/worklog.md | What was done on each day | catching up; add to it when work is finished |
| docs/FE/ | Angular frontend, with its build plan (plan.md) | working in FE/ |
| docs/BE/ | ASP.NET Core Web API | working on the backend |
| docs/DB/ | Database | working on the schema or data |

Skills of Claude Code live in .claude/skills/: add-feature builds a screen; review-ui
reviews the finished UI, only when the owner types /review-ui.

## Rules
- A rule lives in one file only; other files link to it.
- A rule that concerns two or more parts stays in docs/, not in a subfolder.
- FE, BE and DB files describe how a part is built, never business rules.
