# Heera Hardware — showroom website

Static, dependency-free site for **Heera Hardware**, Hosapete (established 1983).
Open `index.html` directly in a browser, or serve the folder with any static host.

## File structure

```
index.html          Markup + SEO/meta tags + LocalBusiness JSON-LD + inline SVG artwork
assets/
  favicon.svg       Gold "H" monogram favicon
css/
  styles.css        All styles; palette, fonts and spacing tokens are in :root at the top
js/
  config.js         SITE_CONFIG — business name, phone / WhatsApp, email, address, maps URL
  data.js           Content data — customer reviews, milestone awards, award icons
  main.js           Site behaviour — hydration, counters, menus, accordions, reviews, milestones, FAQ, form
```

Scripts load in this order: `config.js` (head, so the `js` class is set before first paint),
then `data.js` and `main.js` at the end of `<body>`.

## What to edit where

| I want to change… | Edit |
| --- | --- |
| Phone / WhatsApp number, display phone, email, address, maps link | `js/config.js` → `SITE_CONFIG` |
| Colours, fonts, radii, shadows, spacing | `css/styles.css` → `:root` tokens |
| Layout, typography, responsive rules | `css/styles.css` |
| Customer reviews, award details, award medal marks | `js/data.js` |
| Products, branches, FAQs, story and other page copy | `index.html` |
| Storefront, story, map and gallery photos | Swap the inline `.img-slot` figures in `index.html` (each slot has a comment with the suggested photo and aspect ratio) |

## Placeholders before going live

- `SITE_CONFIG.whatsappNumber` is `919000000000`, `phoneDisplay` is `+91 90000 00000` and
  `email` is `hello@heerahardware.in`. Replace them in `js/config.js`; links, labels and the
  consultation form update automatically.
- The address, branch card details and JSON-LD telephone mirror the same placeholders — update
  them together with `SITE_CONFIG`.
- Open Graph / Twitter URLs use `https://www.heerahardware.in/` and `og-heera-hardware.jpg` as
  placeholders; replace them with the live domain and a real 1200 × 630 share image.
- All imagery is intentionally lightweight inline SVG / CSS-gradient artwork; there are no
  binary image dependencies yet.

## Behaviour notes

- **Years since 1983** are computed at runtime (`currentYear - SITE_CONFIG.established`), so
  copy such as "43 years" updates on its own each year.
- **Reviews**: 20 entries (4 × 5★, 4 × 4★, 12 × 3★ = 3.6 average). Pagination recalculates on
  resize: 4 columns ≥1200px, 3 ≥900px, 2 ≥600px, 1 below — always 2 rows per page.
- **Products**: horizontal expanding accordion at ≥1040px, vertical accordion below.
- **Milestones**: six award thumbnails (2020–2025) with a detail panel and accessible lightbox
  (arrow keys cycle, Esc closes, focus returns to the trigger).
- **Consultation form**: validates fields, then opens WhatsApp with a prefilled message.
- **Reduced motion**: respects `prefers-reduced-motion` for reveals, counters, smooth scrolling
  and marquee animation.
