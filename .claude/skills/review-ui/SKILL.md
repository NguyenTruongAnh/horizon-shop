---
name: review-ui
description: Reviews the Horizon UI (the pages the owner picks, or all) in a real browser, first as a customer, then as a senior web designer, and proposes ranked fixes without changing code. Started only by the owner with /review-ui.
argument-hint: "[user | designer] [page, e.g. products | all]"
disable-model-invocation: true
---

# Review the UI

Request: $ARGUMENTS

- user or designer: play only that role. Neither given: both, user first.
- Page or path: review that screen and the steps right before and after it.
- "all": review every screen that is built, without asking.
- No page given: ask which pages before anything else, before reading docs or taking
  screenshots. Use AskUserQuestion with several choices allowed:
  - First the screens changed on this branch (git status, git diff --stat main), marked as
    being built now; then the other built screens, grouped to fit; and "All pages".
  - The owner names pages: review only those.
  - The owner answers "all", or answers without naming a page: review every screen.
  - No answer yet: wait, do not start.
- Start by naming the scope in one line. Problems outside it: at most one line at the
  end, without looking for them.

Review only. Do not edit code or docs, install, or commit. Fixes start after the
owner picks them.

## 1. Know what was intended
Read docs/business.md, docs/FE/style.md, docs/FE/ux.md and docs/FE/plan.md. A
screen that a later step will build is missing, not badly designed: say so once.
Read the last review in docs/worklog.md, so settled decisions are not reopened
without a new reason.

## 2. Look at the real app
- Use the dev server if it already runs on port 4200. Otherwise start it (npm start
  in FE/) and stop it at the end. Never stop a server you did not start.
- Capture 360, 768 and 1280px (Node and an installed Chrome are enough):

      node .claude/skills/review-ui/scripts/capture.mjs <empty folder outside the repo> home products "products::.product-card__button"

  Paths have no leading slash. "path::selector" clicks before the shot, for
  dialogs, drawers and menus; add more ::selector parts for more clicks. It also
  prints sideways scroll, small touch targets and console errors. "missing" also lists a
  target that something covers, so a mouse cannot reach it. Check in the
  screenshot that the click opened what you expected.
- Open every screenshot. Judge only what you saw; never review from the code alone.
- Cover the states that the reviewed part has, not only the happy path: loading (?q=mock:slow), error
  (?q=mock:500), empty (?q=khongcogi), sold out, long names, broken image, one and
  many images, English.

## 3. Role: customer
Someone who likes model kits, on a phone, in a hurry, who has never seen the site.
Try the tasks that touch the reviewed part and write down each hesitation, wrong turn and extra tap:
1. What does this shop sell, and can I trust it?
2. Find a kit of a known grade within a budget.
3. Search for a character by name, in lowercase and without accents.
4. Compare two products, then go back to the list without losing my place.
5. Look closely at the photos of one product.
6. Buy it: is it clear what happens after the button?
7. Find out what to do when it is sold out.

Speak as this person: "I did not notice that...", not "the affordance is weak".

## 4. Role: senior web designer
| Check | Question |
|---|---|
| Hierarchy | What do I see first, second, third? Is it the right order? |
| Harmony | Do spacing, radius, borders, colors and shapes belong to one family? |
| Repetition | What feels heavy or cluttered when it repeats 12 times? |
| Color | Does each color mean one thing? Is any state shown by color alone? |
| Typography | Sizes, weights, line length, cut-off text |
| Balance | Large gaps, crowded areas, things that almost line up |
| Consistency | Same action, same look and words on every screen? |
| Feedback | Does every action answer: hover, focus, loading, success, error? |
| Responsive | Is each width designed, or only squeezed? |
| Accessibility | Contrast 4.5:1, visible focus, 44px targets, keyboard order |

Known preferences of the owner: a strong model-kit character, but no clutter; no
repeated horizontal bars; cards must not feel boxed in; status must be obvious
without color.

## 5. Report
In the language the owner writes in, in plain words, short enough to read in a few
minutes. No file names or CSS terms unless they help the owner decide.

1. Verdict: two or three sentences, with the one or two biggest problems.
2. What works and must be kept: at most three points.
3. Problems, most harmful first. For each: where, what the visitor experiences, the
   fix. Levels:
   - Must fix: blocks or misleads a visitor
   - Should fix: slows them down or breaks the harmony
   - Polish: nice to have
4. Order of work: small batches, and why in that order.
5. What was not checked, and the scope. No real visitors were tested; say so.

Rules:
- Only report what you can point to in a screenshot or repeat in the browser.
- Mark opinions of taste as opinions. Merge duplicates; at most 12 problems.
- Do not invent problems: a good screen may get a short report.
- Say when a fix changes a rule in docs/ or a decision the owner made.
- For a change of look, offer to make 2 or 3 mockups with real products first.
- End by asking which batch to do.
