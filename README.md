# Nanay's Batchoy & Canton Toppings — Landing Page

A fast-casual, tactile landing page concept for **Nanay's Batchoy & Canton Toppings** (C.M. Cabahug Street, Mandaue City, Cebu), built for **CPE363 Software Design**.

**Live Demo (Vercel):** https://nanays-batchoy.vercel.app

## Highlights
- **Design System:** Modeled after [Xi'an Famous Foods](https://www.xianfoods.com) — warm cream canvas (`#F1EEE3`), vibrant red diner tray (`#D61A1F`), burgundy alphanumeric dish codes (`#8E0E13`), tilted yellow sticker buttons (`#F8CA1B`), wavy section dividers, and boxy display typography (`Chakra Petch` + `Open Sans` + `Space Mono`).
- **Real Local Photography:** Uses authentic photos from Nanay's Google Maps listing (glowing *Nanay Tessie's* storefront at night, counter prep, hanging puso, steaming batchoy, and loaded canton toppings).
- **Late-Night Utility:**
  - Live `3:00 PM – 5:00 AM` open/closed status marquee ticker.
  - Interactive category-filtered menu board (`All Dishes`, `Batchoy`, `Canton Toppings`, `Add-Ons & Drinks`).
  - Lightweight group/pickup **Order Note** builder with one-click copy for barkadas and night-shift teams.
  - Embedded Google Map and direct directions link to C.M. Cabahug St., Mandaue City.
- **Motion & Micro-Interactions:** Powered by **Motion (Framer Motion `motion@12`)** with GPU-accelerated spring entrances, scroll-linked progress bar, `inView` staggered reveals, tactile hover/tap feedback, and full `prefers-reduced-motion` support.
- **Figma Prototype Parity:** Synced 1:1 into Figma (`Desktop 1440` & `Mobile 390`) with vertical scrolling, scroll-to-section navigation anchors, live Google Maps / `tel:` links, and slide-up bottom Order Note overlays.

## Run Locally
Open `index.html` directly, or serve locally with:
```bash
npx serve .
```
