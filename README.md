# YallaGo! One — landing page

The Arabic (RTL) landing page for the YallaGo! One free-month gift: it walks the visitor
from the WhatsApp message to downloading YallaGo Pro and activating the gift.
Next.js 15 (App Router), TypeScript, CSS Modules, Yalla Design UI tokens.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
pnpm lint
```

## Where things live

| What | Where |
|---|---|
| The offer's numbers (price, discount, cap, rides, deliveries) — every section reads them from here | `src/config/offer.ts` |
| Store links, WhatsApp, the app deep link (`APP_LINK.scheme`, empty until the app team provides it) | `src/config/links.ts` |
| Page sections, in order | `src/app/page.tsx`, `src/components/landing/` |
| The phone mockups' app screens (from the Yalla go UI-UX Figma file) | `public/landing/app/` |
| Design tokens | `src/styles/tokens.css` |
| Share image (regeneration steps inside) | `scripts/og-image.html` → `src/app/opengraph-image.jpg` |

## Notes

- Served from the main site's domain: `metadataBase` in `src/app/layout.tsx` is `https://yallago.net`.
- The desktop QR code links back to this page with `?open=app`; a phone arriving that way is sent
  on to the app or its store (`OpenAppFromQr`).
- Images are cache-busted by renaming (`-v2`, `-v3`): the Next image optimizer caches by URL.
