# UX, responsive, loading, images

## Responsive (mobile first)
| Width | Product grid | Detail page |
|---|---|---|
| < 640px | 2 columns | 1 column: status and name, images, info |
| 640-1023px | 3 columns | 2 columns: images, info |
| 1024-1279px | 3 columns (beside the sidebar) | 2 columns |
| >= 1280px | 4 columns | 2 columns |
- Header < 640px: logo mark only (links home, aria-label "Horizon"), search, menu.
- Product list: from 1024px the catalog menu and the filters are in the left
  column; below, each opens in a drawer. The filters apply together with a button and keep the
  scroll position; changing the page goes to the top.
- Filter groups fold: availability, product type and price start open, the others open by
  hand or when they have a selected value. Lists over 6 options have "Show more".
- A drawer keeps its actions in a footer that does not scroll (drawerFooter).
- Detail page below 640px: the price and the buy button stick to the bottom, above
  the safe area, and stop before the footer. The price is not repeated above.
- Detail page from 1024px: the image column always keeps room for the thumbnails, so
  the text does not move when the product arrives.
- Related products (product-grid): 2 columns on phones, 4 small cards in a row from about 730px.
- Home lists (product-grid with oneRow), six products each: 2 columns on phones, 3 from
  640px, then one row: 4 cards from 768px (the last two are hidden), 6 from 1280px.

## Loading
- Skeletons at once; after 500ms also the loading indicator (style.md).
- Skeletons match the size and layout of the real content.
- Keep old results while filtering; never flash white.
- Empty state has "show all products"; error state has "retry".
- prefers-reduced-motion: no skeleton animation.

## Images (one shared product-image component)
- Fixed 4:5 frame, always object-fit: cover: no empty bands on any side.
- Images should already be 4:5 (docs/business.md); other ratios are cropped.
- Zoom (PhotoSwipe) shows the full, uncropped image using its width and height.
- NgOptimizedImage with fill and sizes; main image high priority, others lazy.
  It creates several sizes only with an image loader: add one when the backend
  or a CDN can resize images.
- Broken or missing image: fallback in the same frame, without zoom.

## Accessibility
- Alt text, keyboard support, pre_order and sold_out always have a
  text label. On cards in_stock is the default and has none; the detail page
  shows a label for every status.
- WCAG 2.2 AA: contrast 4.5:1 for text, visible focus, touch targets 44px.
- Dialog and drawer trap focus, close on Esc, return focus on close.

## Performance targets
- LCP < 2.5s, INP < 200ms, CLS < 0.1.
- Lazy load routes; check bundle budgets in angular.json.
- Measure on the mock build (api.md), not on the dev server.
