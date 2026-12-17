# ABAQ Fragrances — Online Store

Minimal English (LTR) luxury store for **ABAQ Fragrances**, built from the original
Shopify store data (https://abaqfragrances.myshopify.com): **96 products** (including 6 newest at the top of Shop All: SUMMER ESCAPE, DEEP BLUE, SILVER ICON, MARBLE, MAJESTIC 50, 9 — local images in `assets/images/products/`) with real
50ml/100ml prices and real product images from the CDN, 37 of them Best Sellers.

## Structure (handover)

```
index.html                  Page + OG/Twitter tags
css/style.css               All styles (light only, pure white & black)
js/main.js                  CONFIG + product data at the top, then store logic
assets/images/
  logo.png                  Transparent ABAQ logo (nav, black on white)
  unisex.jpg                Unisex collection photo (owner-supplied)
  og-share-card.png         Live preview card 1200×630 (black/white, new logo)
  og-card-logo.png          Same live card (fresh URL for WhatsApp cache)
  favicon.png               Site icon
README.md
```

## Features

- **Light mode only** — pure white `#ffffff` background (no off-white),
  black text/buttons with white text on black. Black-and-white palette only.
- MIXI-style layout: full-width image banner (image + Shop Now, no headline),
  Best Sellers as a **horizontal scroll carousel** (snap + arrows; about two
  cards visible on phones with a peek of the next), Shop All,
  REVIEWS (WhatsApp review CTA, no invented ratings), then Collections
  (Men's / Women's / Unisex large image cards that filter the shop; the
  Unisex photo is owner-supplied at `assets/images/unisex.jpg`).
  Transparent ABAQ logo alone in the nav, no text beside it.
- Shop grid: **2 columns on phones**, 3 on tablets, 4 on desktop.
  Shows **8 products first** with a **Show More** button (+8 each click);
  the counter resets on search/filter/sort.
- Search uses exactly 4 fields per product — `originalEn`, `originalAr`,
  `displayEn`, `displayAr` (original/inspired name and displayed name, each in
  English and Arabic; case/diacritic-insensitive with Arabic hamza/taa-marbuta
  normalization) — plus filters (All / Best Sellers / Men's /
  Women's / Unisex), sort by featured / price / name. 
- MIXI-style product card: square image, bold name, "Inspired by ...",
  "From LE x.00 EGP", a **Quick View** button (one click opens the full
  details modal directly; clicking the image or name does the same) and a
  quick Add to Cart; size choice (50ml/100ml) and notes live in the modal.
  Every product shows its notes (Top/Heart/Base; BLUE CURRENT keeps its
  original Marine / Green & Woody / Character labels via `notesList`).
- **Automatic offers** (announced in a moving black marquee bar at the very
  top of the page, above the nav/logo and not sticky; applied in
  the cart drawer): **Buy 2, Get 1 Free** — every 3 items, the cheapest
  item(s) are free (`floor(items/3)` free, discount = sum of the cheapest
  unit prices, quantities/sizes respected) — or **Buy 2, Get 20% Off** —
  20% off the subtotal with 2+ items. The cart auto-selects whichever offer
  saves more; the customer can switch with the radio options in the drawer
  (each shows its saving, ineligible offers are disabled with an
  "Add N more item(s)" hint). Cart summary shows Subtotal / Discount
  (offer name, negative) / Total, updating instantly on any cart change,
  and the WhatsApp order text + success screen include the applied offer,
  discount and final total.
- Checkout form (Name / Phone / Governorate / Address / Notes) that generates an
  order number `ABAQ-YYYYMMDD-XXXX` and sends the order via WhatsApp
  (`wa.me/201558585433`), with a copy-order button. Email is the fallback.
- Floating WhatsApp button; minimal footer (store + policy links, no
  contact block).
- Live preview card (OG/Twitter) pointing at
  `https://abaq-fragrances-store.vercel.app/`.

## Settings (top of `js/main.js`)

```js
const CONFIG = {
  storeEmail: "m9doctor24@gmail.com", // fallback order email
  whatsappNumber: "201558585433",     // WhatsApp orders: 01558585433
  currency: "EGP",
  ...
};
```

WhatsApp ordering is active on 01558585433 (`whatsappNumber` in international
format without `+`); orders open in `wa.me` with the order text prefilled.

## Data notes

- The product formerly shown as DARK NOIR with inverted prices
  (50ml = 1000 EGP, 100ml = 600 EGP) is now **Nice / نايس** with the prices
  swapped (50ml = 600 EGP, 100ml = 1000 EGP). The other DARK NOIR
  (700/1250 EGP) is unchanged.
- Product `cat` (men/women/unisex) drives the Collections cards and the
  Men's/Women's/Unisex shop filters.
- WhatsApp order number 01558585433 was provided by the store owner;
  no social links were confirmed, so none were invented.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Static site — push to GitHub and link to Vercel; every push auto-deploys.
If the final domain changes, update the OG/canonical tags in `index.html`.
