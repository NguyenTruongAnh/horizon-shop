# Style: Horizon (colors taken from the logo)

## Design language: the runner
Every screen looks like a model kit runner: the plastic frame that holds the parts
of a kit. New UI must reuse these pieces before inventing a new look.

| Piece | Meaning | Look |
|---|---|---|
| Rail | groups or frames content | 4px line, --color-rail (--color-rail-on-dark on dark) |
| Part | anything clickable: link, button, card | 2px border, 8px radius, flat fill, no shadow |
| Gate | joins a part to its rail | 6px stub |
| Selected part | cut from the runner | primary fill, white text; the gate shrinks to a red stub |
| Tag | names a group | 32px dark square with a letter; red when open |
| Part code | numbers items in a group | A1, A2...: Saira 12px, muted |

- Mixins in src/styles/_mixins.scss: part, part-selected, runner-list,
  runner-list-part. Use them; do not copy their CSS.
- Hover: primary border and primary-soft fill (on dark: white border and
  surface-dark-hover).
- Codes, tags, rails and gates are decoration: aria-hidden or pseudo-elements.
  Meaning always comes from text and aria attributes.
- Keep it calm: one runner per area, gates only where something can be selected.
  Text blocks and prices stay plain. No glow, gradients or shadows.
  Slanted shapes belong to product cards and the tabs of side panels.

How to apply it to the next screens:
- Product list: cards are not runners: many of them side by side look cluttered
  (see Product card). Filters are parts;
  active filters are selected parts. The filter drawer uses runner-list.
- Pagination: a horizontal runner like the header menu; the current page is the
  selected part.
- Product detail: the main image sits in the status frame of the product cards
  (src/styles/_status-frame.scss), with previous and next buttons on it when there
  are several, and thumbnails with a primary border on the current one: below the
  image, or beside it from 1024px. A sold-out product has the stamp of the cards at
  the top right of the image, which keeps its colors so it can be studied, and a
  muted price. Specs and description are panels with a slanted tab (mixins panel
  and panel-tab); a longer description uses two columns from 1024px. One solid buy
  button in the status color, as wide as the specs.
- Dialogs and drawers: surface panel, heading in Saira, actions as parts.
- Home banner: primary fill, white button, and our own drawing of a runner
  (public/images/home-banner.svg). It is the only decorative runner of the page.
- Section titles (home): a small dark slanted tag before the title; do not number
  sections.
- The featured products of the home page lie on a cutting mat: a primary-soft panel with
  a thin grid and rulers, so they do not merge with the new products above. Use the mat
  once per page and keep its lines faint. Never put a dark band in a page: the sticky
  header disappears into it. Each list has one line that says what is in it and a
  link to all products.
- Guide page: our own drawings in the colors of the banner;
  explain by letting visitors try (build, pose, resize), with short, playful text.
  The size comparison lies on the cutting mat. The contents are parts with a picture. Other
  kinds come out of a capsule machine, common words are the steps of a building manual that
  follows one plastic part, and the page ends with three ways to start on a runner-list.
  Its drawings (public/images/guide/) are 160x120 with a 3px dark outline and flat fills.
- Long information pages: light slanted bands (slanted-band mixin) and plain sections take
  turns, each section with its own layout.
- Guide and manufacturers pages: the same switch at the top of both, one plate cut by a slanted
  line, with a picture on each half. Do not link them with plain text only.
- Manufacturers page: simple and quiet, by the owner's choice: no shelf, boxes or 3D. The names
  are a runner-list like the catalog menu, beside one 4:5 photo of the newest product and a
  short text with thin dividers. Below the desktop width every brand is a row with a small
  photo that opens below its own name; all are closed at first. No select and no row to swipe.
  Without a photo a drawing of the kind takes its place. Makers the shop does not carry have a
  drawing of what they are known for.
- Contact page: one plain card per channel; only the Zalo button is solid.

Tokens live in src/styles/_tokens.scss. Components use variables, never hex codes.

:root {
  --color-bg: #F5F8FF;
  --color-surface: #FFFFFF;
  --color-text: #101828;
  --color-text-muted: #475467;
  --color-border: #D0D5DD;
  --color-primary: #1D4ED8;
  --color-primary-hover: #1E40AF;
  --color-primary-active: #1E3A8A;
  --color-primary-soft: #DCE7FF;
  --color-preorder: #FFC400;
  --color-preorder-hover: #E6AE00;
  --color-preorder-active: #CC9A00;
  --color-stock-bg: #DCFAE6;
  --color-stock-text: #085D3A;
  --color-soldout-bg: #E4E7EC;
  --color-soldout-text: #344054;
  --color-soldout-frame: #98A2B3;
  --color-outline: #667085;
  --color-outline-hover: #F2F4F7;
  --color-outline-active: #E4E7EC;
  --color-surface-dark: #101828;
  --color-surface-dark-hover: #1F2A44;
  --color-rail: #98A2B3;
  --color-rail-on-dark: #475467;
  --color-cut: #D92D20;
}

## Color roles
- Text color: text, header and footer background. Primary: buttons, links, banner.
- Red: prices (sold_out price is muted), cut gates and the open group tag.
- Yellow: pre-order state only, never as text color.

## Contrast rules
- Header and footer (dark): links white, focus ring #3B82F6 (primary is too dim there).
- Form field borders use --color-outline; --color-border is for dividers only.
- Price red only on bg or surface. It is 4.54:1 on bg: do not lighten either.

## Header and menus
- Header: surface-dark, 80px high from 1024px, 64px below. The menu is a
  horizontal runner: parts between two rails.
- Side panels (catalog, filters): 2px rail border, 4px radius, and a dark slanted
  tab with the title on top, to match the product cards.
- Mobile menu and catalog menu: runner-list. The catalog menu is a panel
  with one compartment per group (A, B, C...) and part codes on its items.

## Logo (public/brand/)
- horizon-logo-dark.svg: header and footer (dark), height 48px. Below 640px the
  header shows only its mark, 44px, cropped with object-fit.
- horizon-logo.svg: light backgrounds.
- horizon-icon.svg: avatar, stickers.
- horizon-favicon.svg: browser tab, 16-32px.
- Do not recolor, stretch or add effects.

## Buttons by status (keep this mapping in one place)
| status | Badge | Button |
|---|---|---|
| in_stock | stock-bg / stock-text | primary, white text |
| pre_order | preorder, text color | preorder, text color |
| sold_out | soldout-bg / soldout-text | surface, outline border |
- Solid buttons are for the one main action of a page or dialog. Cards repeat, so
  theirs are outlined in the frame color and fill on hover: the photos come first.
- Red (--color-cut) marks a selection or a cut, never a price: prices use the text
  color. Keep red free for discounts.
- Min height 44px. Hover inside @media (hover: hover).
- :focus-visible: 2px primary outline, 2px offset (cards: see below).

## Product card
- An open, asymmetric frame: a heavy 10px bracket at the top left and a light 3px
  bracket at the bottom right, with slanted ends. The other sides stay open, so a
  full page of cards does not feel boxed in. No rails or gates.
- The frame shows the status, never the grade, in the color of the button:
  in_stock primary, pre_order preorder, sold_out soldout-frame.
- Plate on the image, grown out of the heavy bracket: only the product line, that
  is the grade with its full name in two small lines (config/product-grade.ts),
  else the series or the category. Never the scale: it has a fixed
  place, to the right of the brand. The image starts lower, so most of the plate
  sits above it and hides no faces.
- Badge at the bottom right of the 4:5 image, for pre_order only; in_stock has
  none (hasCardBadge in config/product-status.ts).
- Order: image, brand in caps and scale, name (2 lines, 3 at most), price, button.
- Button focus: a ring drawn inward in the color of its text.
- The product name is a link stretched over the card; the buy button sits above
  it as a sibling. Never nest a button inside a link.
- Hover closes the frame: both brackets grow around the card; image scale 1.04.
  With prefers-reduced-motion the frame closes at once and the image stays still.
- sold_out must be clear without color: its badge becomes a large dark stamp,
  tilted across the middle of the image, and the image is gray and faded.
- The skeleton (product-card-skeleton) has the same size as the card.

## Loading indicator (shared/components/loading-indicator)
- A small runner whose four parts fill in one by one, the last in red. It appears
  after 500ms of loading, over the skeletons or the previous products.
- With prefers-reduced-motion it does not move; the label says it is loading.

## Typography (self-hosted, with Vietnamese glyphs)
- Body: "Be Vietnam Pro", system-ui. Headings: "Saira", sans-serif.
- Sizes: 12, 14, 16 (body), 20, 24, 32px, declared as tokens in rem.

## Other tokens
- Content width: 1280px at most; side gutter 16px, 32px from 1024px. Wrap each
  page in the .page class.
- --color-focus: primary; --color-focus-on-dark inside dark areas.
- Spacing: 4, 8, 12, 16, 24, 32, 48px.
- Radius: 4, 8, 12px.
- Breakpoints: 640px, 1024px, 1280px, defined once as SCSS mixins.
- z-index: named tokens for header, drawer, dialog, toast.
