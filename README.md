# ABAQ Fragrances — Online Store

Minimal English (LTR) luxury store for **ABAQ Fragrances**, built from the original
Shopify store data (https://abaqfragrances.myshopify.com): **90 products** with real
50ml/100ml prices and real product images from the CDN, 37 of them Best Sellers.

## Structure (handover)

```
index.html                  Page + OG/Twitter tags + theme pre-paint script
css/style.css               All styles (dark/light theme variables)
js/main.js                  CONFIG + product data at the top, then store logic
assets/images/
  og-share-card.png         Live preview card 1200×630
  favicon.png               Site icon
README.md
```

## Features

- **Dark mode (default) / Light mode** toggle (sun/moon) in the nav; the choice is
  saved in `localStorage` (`abaq_theme`) and applied before first paint — no flash.
  Black & gold identity in both themes (light = ivory/white).
- Short home page: brief hero, Best Sellers, shop grid, compact footer.
  Brand logo image (from the original store) in the nav and footer.
- Product grid: **2 columns on phones**, 3 on tablets, 4 on desktop.
  Shows **8 products first** with a **Show More** button (+8 each click) in both
  Best Sellers and the shop; the counter resets on search/filter/sort.
- Search (name / inspired-by / tags), filters (All / Best Sellers / Favorites),
  sort by featured / price / name.
- Product card with real image, 50ml/100ml size toggle with price, details modal
  (inspired-by + top/heart/base notes in English from the original store data).
- Favorites and a cart drawer (quantities, remove, subtotal/total) saved in
  `localStorage`.
- Checkout form (Name / Phone / Governorate / Address / Notes) that generates an
  order number `ABAQ-YYYYMMDD-XXXX` and sends the order via WhatsApp
  (`wa.me/201558585433`), with a copy-order button. Email is the fallback.
- Floating WhatsApp button; footer with the original store's policy links.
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

- Prices are copied exactly from the original store, including the anomaly
  (one of the two **DARK NOIR** products: 50ml = 1000 EGP, 100ml = 600 EGP —
  to review with the store owner).
- Product `cat` (men/women/unisex) remains in the data for reference, but
  collections and category filters are no longer shown in the UI.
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
