# UX, responsive, loading, images

## Responsive (mobile first)
| Width | Product grid | Detail page |
|---|---|---|
| < 640px | 2 columns | 1 column: images, then info |
| 640-1023px | 3 columns | 1 column |
| >= 1024px | 4 columns | 2 columns |
- Header < 640px: logo icon only (links home, aria-label "Horizon"), search, menu.
- Filters open in a drawer on mobile.
- Detail page on mobile: sticky buy button, respect safe areas.

## Loading
- Skeletons match the size and layout of the real content.
- Keep old results while filtering; never flash white.
- Empty state has "clear filters"; error state has "retry".
- prefers-reduced-motion: no skeleton animation.

## Images (one shared product-image component)
- Fixed 4:5 frame, always object-fit: cover: no empty bands on any side.
- Images should already be 4:5 (docs/business.md); other ratios are cropped.
- Zoom (PhotoSwipe) shows the full, uncropped image using its width and height.
- NgOptimizedImage with fill and sizes; main image high priority, others lazy.
  It creates several sizes only with an image loader: add one when the backend
  or a CDN can resize images.
- Broken image: fallback in the same frame.

## Accessibility
- Alt text, keyboard support, status always has a text label.
- WCAG 2.2 AA: contrast 4.5:1 for text, visible focus, touch targets 44px.
- Dialog and drawer trap focus, close on Esc, return focus on close.

## Performance targets
- LCP < 2.5s, INP < 200ms, CLS < 0.1.
- Lazy load routes; check bundle budgets in angular.json.
- Measure on the mock build (api.md), not on the dev server.
