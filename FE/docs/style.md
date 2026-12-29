# Style: Horizon (colors taken from the logo)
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
  --color-price: #D92D20;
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
}

## Color roles
- Text color: text and footer. Primary: buttons, links, banner.
- Red: prices and the active menu underline (sold_out price is muted).
- Yellow: pre-order state only, never as text color.

## Contrast rules
- Footer (dark): links white, focus ring #3B82F6 (primary is too dim there).
- Form field borders use --color-outline; --color-border is for dividers only.
- Price red only on bg or surface. It is 4.54:1 on bg: do not lighten either.

## Header
- Surface background, 3px primary bottom border.
- Menu links: hover and active look the same: primary text and a 5px red bar over the
  header border, growing from the center (150ms), slanted like the logo. In the
  mobile menu the bar is vertical, on the left. Never two active items.

## Logo (public/brand/)
- horizon-logo.svg (mark and wordmark): screens >= 640px, height 48px.
- horizon-icon.svg: screens < 640px (height 44px), avatar, stickers.
- horizon-favicon.svg: browser tab, 16-32px.
- horizon-logo-dark.svg: dark backgrounds such as the footer.
- Do not recolor, stretch or add effects.

## Buttons by status (keep this mapping in one place)
| status | Badge | Button |
|---|---|---|
| in_stock | stock-bg / stock-text | primary, white text |
| pre_order | preorder, text color | preorder, text color |
| sold_out | soldout-bg / soldout-text | surface, outline border |
- Min height 44px. Hover inside @media (hover: hover).
- :focus-visible: 2px primary outline, 2px offset (cards: see below).

## Product card (mecha)
- 2px frame: in_stock primary, pre_order preorder, sold_out soldout-frame.
- 22px chamfer at top right and bottom left (clip-path).
- Order: status badge and grade/scale, 4:5 image, brand in caps,
  name (max 2 lines), price, button (4px radius).
- Draw button focus inward so clip-path does not cut it. Color: white on the
  primary button, text color on the preorder and outline buttons (a primary ring
  is invisible on a primary button).
- The product name is a link stretched over the card; the buy button sits above
  it as a sibling. Never nest a button inside a link.
- Hover: lift 4px, image scale 1.04; off with prefers-reduced-motion.

## Typography (self-hosted, with Vietnamese glyphs)
- Body: "Be Vietnam Pro", system-ui. Headings: "Saira", sans-serif.
- Sizes: 12, 14, 16 (body), 20, 24, 32px, declared as tokens in rem.

## Other tokens
- Content width: 1280px at most; side gutter 16px, 32px from 1024px. Wrap each
  page in the .page class.
- --color-focus: primary; --color-focus-on-dark inside dark areas.
- Spacing: 4, 8, 12, 16, 24, 32, 48px.
- Radius: 4, 8, 12px.
- Breakpoints: 640px, 1024px, defined once as SCSS mixins.
- z-index: named tokens for header, drawer, dialog, toast.
