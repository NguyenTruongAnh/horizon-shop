# Auth and permissions
Public pages stay public. This is the foundation for later.

## core/auth/
- AuthService: current user and permissions as signals;
  login, logout, hasPermission(p), hasAny(list). Mock user for now.
- Permission: a typed union such as 'product.create' | 'product.delete'.
  Check permissions, not role names.
- authGuard: not logged in -> /login?returnUrl=
- permissionGuard: reads route data.permissions, else -> /forbidden
- HasPermissionDirective: *appHasPermission="'product.delete'"

## Usage
- Route: canMatch: [authGuard, permissionGuard],
  data: { permissions: ['product.create'] }
- Button: hide with the directive when the user may never do it;
  disable with a reason when it is only unavailable right now.
- Action: check hasPermission() again inside the handler.

## Rules
- Frontend checks are for UX only; the backend must enforce every permission.
- Protected routes render on the client (RenderMode.Client).
- Token storage is undecided; prefer an HttpOnly cookie. Ask before choosing.
- Frontend and API run on two servers. Host them under one parent domain
  (e.g. horizon.vn and api.horizon.vn) so the login cookie works reliably.
- Send credentials only to endpoints that need login (api.md).
- Never keep the current user in a module-level variable: the SSR server is
  shared by all visitors.
