# Code quality: readable, scalable, maintainable

## Readable
- A reader should understand the code without the author explaining it.
- Names say intent: isSoldOut, loadProducts. No unclear abbreviations.
- Small functions doing one thing; early returns; at most 3 nesting levels.
- No clever one-liners, nested ternaries or long RxJS chains without named steps.
- Comments explain why, not what. No commented-out code.
- No magic numbers or strings: use named constants or unions.
- No any. Explicit types on public members.

## Scalable
- Organize by feature; lazy load each feature.
- Pages load data; presentational components use input()/output() only.
- Add to existing patterns before inventing new ones.
- Status-dependent behavior comes from one config map.

## Maintainable
- One responsibility per file. Split a file above about 300 lines.
- Extract shared code when the second real use appears, not before.
- Map API data to UI models in services, not in templates.
- Ask before adding a dependency.
- No console.log; unsubscribe with takeUntilDestroyed or use async/toSignal.
- Update the docs when a rule changes.

## Tooling and git
- angular-eslint and Prettier; no warnings left behind.
- Conventional commits in English: feat:, fix:, refactor:, docs:, test:, chore:

## Naming
| What | Rule | Example |
|---|---|---|
| Files and folders | kebab-case with type suffix | product-card.component.ts |
| Classes, interfaces, types | PascalCase, no I prefix | ProductCardComponent, Product |
| Component selector | app- prefix, kebab-case | app-product-card |
| Directive selector | app prefix, camelCase | appHasPermission |
| Variables, properties, functions | camelCase | selectedBrand |
| Functions | verb first | loadProducts, toggleDrawer |
| Booleans | is, has, can, should | isLoading, canDelete |
| Arrays | plural | products |
| Observables | $ suffix (signals have none) | products$ |
| Constants | UPPER_SNAKE_CASE | PAGE_SIZE |
| Outputs | event name, no on prefix | filterChange |
| Template handlers | name the action | addToFilter, not handleClick |
| Guards, interceptors | camelCase functions | authGuard, errorInterceptor |
| Services, API classes | suffix Service, Api | ContactService, ProductApi |

Type suffixes differ from the current Angular default: set them in the
angular.json schematics so the CLI generates matching names.
Unions use the API values ('in_stock'); i18n keys stay camelCase (inStock).
