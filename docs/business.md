# Business

## Phase 1 scope
- Visitors browse products without logging in.
- NO cart, payment or admin screens.
- Every buy button opens a contact dialog: Zalo, Facebook, phone.
- Login and permissions are prepared in code only, for later use.
- Selling online (cart, payment) is a possible later phase. Do not build it now.

## Pages
| Route | Content |
|---|---|
| / | Banner, new products, featured products |
| /products | Search, filter, sort, pagination |
| /products/:slug | Product detail |
| /guide | Kinds of products, Gundam grades and sizes, common words, ways to start |
| /brands | The manufacturers and their best-known lines |
| /contact | Contact information |
| ** | 404 not found |
| /login, /forbidden | Placeholders |

## Product
| Field | Notes |
|---|---|
| id, slug, name | slug is used in the URL |
| price | VND, integer, required |
| images | url, alt, width, height (px); first is the cover; see Product images |
| category | kind of product: model_kit, figure, action_figure, other |
| brand | manufacturer, { slug, name }: Bandai, Kotobukiya, Good Smile, ... |
| series | product line, { slug, name }: Gundam, Frame Arms Girl, Megami Device, ...; optional |
| grade, scale | e.g. HG, 1/144 or 1/7; optional |
| status | in_stock, pre_order, sold_out |
| createdAt | ISO 8601; drives "new products" |
| isFeatured | boolean; drives "featured products" |
| description | Markdown: intro, box contents, notes; optional |

- Gundam is a series, not a brand: its manufacturer is Bandai.
- Brands and series are data: adding one must not require a code change.
- Names and descriptions are shown as the API returns them in every UI language.
- TODO (owner): do pre-order products need an expected date or a deposit? Are
  there products with "contact for price"?

## Product images
- Upload standard: ratio 4:5, recommended 1200x1500px, product centered with
  about 8% margin on each side.
- The site always fills a 4:5 frame: an image with another ratio loses its
  edges but never leaves empty bands. Zoom shows the full original.
- Later: the admin upload has a 4:5 crop step; the backend validates the ratio
  and generates smaller sizes.

## Status
Vietnamese text shown below; the code uses translation keys.
| status | Label (UI) | Button (UI) |
|---|---|---|
| in_stock | Còn hàng | Liên hệ mua |
| pre_order | Đặt trước | Đặt trước ngay |
| sold_out | Hết hàng | Hỏi khi có hàng (enabled) |

## Rules
- sold_out products stay in the list.
- Search, filters, sort and page are kept in query params.

## Listing
- Page size 12. Sort: newest (default), price ascending, price descending.
- Home: 6 newest; up to 6 featured, newest first, without the ones already among the
  newest. A list without products is hidden. New means the latest createdAt, with no age
  limit; featured is chosen by the shop (isFeatured). Sold-out products can be in both.
- Search matches product name, brand and series; ignores case and Vietnamese
  accents. Every word must match.
- Related products: same series first, then same category; exclude the current
  product; at most 4, newest first. Hide the block when empty.

## Contact
- Zalo (https://zalo.me/<phone>), Facebook (page or Messenger link), phone (tel:).
- Values live in one config file (FE/src/app/core/config/contact.config.ts), never in
  components. They are placeholders. TODO (owner): real values before going live.
- The dialog heading follows the status: contact to buy, contact to pre-order, or ask
  about restock.
- The dialog shows the image, status, name and price of the product, the phone number and a
  "copy link" action. Zalo is the main button. The copy action comes before the channels
  and says why: a chat opens empty, so the visitor pastes the link.

## Navigation and home
- Header menu: Home, Products, Guide, Contact. No brand or series shortcuts there.
- The product page has a catalog menu (left column from 1024px, drawer below):
  - Gundam: by grade (HG, RG, MG, PG, SD)
  - Kotobukiya: by series (Megami Device, Frame Arms Girl, ...)
  - Figure: by brand (Good Smile Company, Alter, ...)
  - Action figure: by series (S.H.Figuarts, figma, ...)
- The catalog menu is curated in one config file. An entry sets the filters and
  replaces the current ones.
- An entry ("All products" included) is marked as current only when the list
  shows exactly what it links to: no search, status or extra filter value.
- On arrival the menu opens the group that contains the current filters, or the first
  group without any search or filter; when no group matches, none. After that only the
  visitor opens or closes a group: the filters below the menu must not move while they
  are being used.
- Header search opens /products?q=... and keeps showing the search text.
- Home banner: one static image and a link to /products.
- /guide explains the hobby to newcomers. Its text lives in the translation files. Each kind
  and grade links to its filtered product list. Kinds and lines beyond the shop are named as
  examples without links, so visitors know the hobby is larger. It ends with three ways to
  start (build, display, pose), each leading to a filtered product list.
- /brands introduces the manufacturers, each once, with the kind it is best known for in
  the shop, with a link to its products. A few makers the shop does not carry are named
  without links. It is reached from /guide and the footer, not from
  the header. State only facts confirmed by a source, preferably the manufacturer. No logos or photos of the manufacturers: they are not ours. A brand is shown with a photo of a shop product.
- /contact: the three contact channels, Zalo first. The footer has them too.

## Filters
- category, brand, series, grade, status, price. Each but the price accepts several
  values: any value within one filter, all filters combined.
- Price is a slider with two handles, in steps of 100,000 VND, both ends included. The
  right end of the rail means no upper limit; it follows the most expensive product.
- Choices in the filter panel apply together with the "Apply" button, so choosing several
  costs one request. Removing a filter above the products applies at once
  and keeps the other choices that are not applied yet; "Clear filters" and a catalog entry
  drop them.
- Changing the search, a filter or the sort goes back to page 1.
- Ignore unknown or invalid query param values.
- The selected filters are listed above the products; each can be removed there.
- "Clear filters" keeps the search and the sort; in the empty state it clears
  everything.

## Mock data
- 30 products covering every status and category, at least 3 brands and 4 series,
  missing series/grade/scale/description, long names, and one broken image.
- Images are 4:5, plus a few with other ratios to test cropping.
- Product names are real; prices, stock and dates are made up.
- Images are photos from the web, for local use only: they are not ours, so they
  stay out of git and of production (docs/FE/api.md, Mock data).
