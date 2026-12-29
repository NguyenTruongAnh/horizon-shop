# User preferences (language, theme)
core/preferences/preferences.service.ts is the only code that touches
localStorage. It exposes signals and set methods.

- Keys: horizon.language ('vi' | 'en'), horizon.theme (later).
- Default: vi, light. Ignore invalid stored values.
- Wrap storage access in try/catch; never access it on the server.
- The server renders vi; apply a saved 'en' right after hydration.
  A short flash of Vietnamese is accepted for now.

## Theme (later, do not build yet)
- Components use only color tokens, so a theme is a second set of values
  under :root[data-theme='dark'].
- Apply the saved theme with a small inline script in index.html before paint.
- Use horizon-logo-dark.svg on dark backgrounds.
- The dark palette is not designed yet: ask before adding it.
