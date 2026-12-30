# Rendering and SEO
The server renders the first page load; after hydration, navigation happens in
the browser (CSR). The app runs locally for now; hosting is undecided.

| Route | RenderMode |
|---|---|
| /contact, /guide, /brands | Prerender (content rarely changes) |
| /, /products, /products/:slug | Server (prices and stock must be current) |
| /login, /forbidden and protected routes | Client |
| ** (404) | Server, status 404 |

- Each page (core/seo): PageMetaStrategy sets the tags from the route title and
  data.descriptionKey. A page that needs its data first, such as a product, sets
  data.hasOwnMeta on its route and calls PageMetaService. Absolute URLs use
  environment.siteUrl.
- Canonical URLs leave out the query params. No og:image outside product pages
  yet: it needs a PNG or JPG.
- Each page: title, meta description, canonical URL, Open Graph tags.
  Share images are PNG or JPG, never SVG.
- Product pages: JSON-LD Product with price (VND) and availability
  (InStock, PreOrder, OutOfStock).
- Unknown product slug: show the not-found state and set HTTP status 404 through
  RESPONSE_INIT (null in the browser). Without it the server answers 200 and
  search engines index the page.
- sitemap.xml and robots.txt; base URL comes from config.
- One URL per page; only Vietnamese is targeted for search for now.

## SSR-safe code
- No direct window/document/localStorage access in code that runs on the server.
  Browser-only work goes in afterNextRender.
- The first render must be identical on server and client: do not choose content
  from the current time, random values or the screen size (use CSS for layout).
- One server process serves many users: never keep user data in module-level
  variables. Use injectable services.
- Later cart, checkout and account pages render on the client; public pages on
  the server.

## Deployment (later)
- Two servers: Node runs Angular SSR, another runs the ASP.NET Core API.
- Allowed hosts: angular.json allows localhost only. Add the real domain with the
  NG_ALLOWED_HOSTS environment variable; other hosts get HTTP 400.
