# Forms and state

## Forms
- Signal Forms (@angular/forms/signals). No template-driven or Reactive Forms.
- Read the current Angular guide before writing the first form.
- Reusable validation rules and schemas in shared/validators/.
- Show errors after touched or submit; disable submit while sending.
- Map server field errors to form fields.

## State: use the simplest level that works
1. Local UI state: signals in the component.
2. Parent and child: input() / output().
3. Shared within one feature: a feature service with signals.
4. NgRx (store + effects): only when several features read and change the
   same data, or async flows depend on each other. Ask me first.
- Search, filters, sort, page: URL query params, not a store.
- NgRx version must match the Angular major.
