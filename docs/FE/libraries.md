# UI libraries (all free and open source)
Use these everywhere. Ask before adding anything else.

| Need | Library | License |
|---|---|---|
| Dialog, drawer, overlay, focus trap, virtual scroll | Angular CDK | MIT |
| Accessible menu, listbox, tabs, combobox | Angular Aria | MIT |
| Image carousel, when CSS scroll snap is not enough | Swiper (not installed) | MIT |
| Image zoom / lightbox | PhotoSwipe | MIT |
| Icons | Lucide: @lucide/angular (lucide-angular is deprecated) | ISC |
| Translations | Transloco (i18n.md) | MIT |
| Markdown to HTML | marked | MIT |

## Rules
- Styling is our own (SCSS and tokens in style.md). No second component kit:
  no Angular Material components, no PrimeNG (paid license from v22).
- Check the version supports Angular 22 before installing.
- Commit package.json and package-lock.json together with the code that needs
  them. Never edit or delete the lock file by hand; use npm ci to install.
- Upgrades go in their own commit; use ng update for @angular/* packages.
- Markdown: render the marked output with [innerHTML] so Angular sanitizes it.
  Never use bypassSecurityTrustHtml.
- Wrap each third-party widget in one component in shared/, so features never
  import the library directly. Icons are the exception: import them one by one.
- PhotoSwipe loads with import() on the first zoom; browser only (SSR safe).
- The gallery of the detail page swipes with CSS scroll snap, without a library:
  it works before hydration and costs no download.

## Motion
- CSS transitions plus animate.enter / animate.leave. Do not use
  @angular/animations (deprecated).
- Route changes: withViewTransitions().
- 150ms for hover and press, 250ms for dialog and drawer; ease-out.
- Animate only transform and opacity. Respect prefers-reduced-motion.
