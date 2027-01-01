# Aruvi Organics Website — Completed Frontend

Completed locally on 2027-01-01. Nothing was pushed to GitHub and nothing
was deployed. Sangeetha will push/deploy herself.

## How ordering works now (no backend, no monthly cost)

- Customers browse products, add to cart (saved in their browser), fill
  delivery details at checkout, and tap **Order on WhatsApp**.
- WhatsApp opens to **+91 82201 91642** with the full order prefilled:
  items, quantities, prices, total, name, phone and address.
- Delivery charge and payment are confirmed on WhatsApp before dispatch.
- The cart is not cleared when WhatsApp opens, so nothing is lost if the
  customer does not press send.
- A floating WhatsApp button and footer WhatsApp/Instagram links are on
  every page.

## What was changed

- Checkout: removed the Cloudflare Worker / Fast2SMS order call; replaced
  with WhatsApp ordering (`src/features/checkout/whatsappOrder.ts`,
  number in `src/config/site.ts`). Address form validates before opening
  WhatsApp and remembers the address on the customer's device.
- Products: one catalogue file is now the single source of truth
  (`src/features/products/services/product.service.ts`). Prices, sizes and
  stock are unchanged. Real product images are used instead of the logo;
  honey shows as Out of Stock and cannot be added to cart.
- Claims cleaned up everywhere: Bilona, Lab Tested, Traditional Methods,
  Free/Fast Delivery and fake ratings removed. Ghee is described as
  "Pure Cow Ghee, made fresh in small batches"; delivery is
  "confirmed on WhatsApp".
- Removed backend-dependent pages: login, register, orders and admin are
  gone from navigation and routes (old links show a friendly 404).
  `/products` redirects to `/shop`.
- Footer now has shop links, WhatsApp number and Instagram
  (@aruviiorganic). Basic SEO title/description/Open Graph tags added.
- `.env` files added to `.gitignore`.
- Logo image optimised (2.2 MB → 80 KB). Mobile layout checked at 390 px.

## How to deploy

Option A — push this code to your GitHub repo yourself, then your existing
frontend hosting will build it as before.

Option B — build and upload manually:

```bash
npm install
npm run build
```

Upload the contents of the `dist/` folder to your hosting. Make sure the
host rewrites unknown routes to `index.html` (SPA fallback) so links like
`/shop` and `/checkout` work when opened directly.

## Open items — need from Sangeetha

1. **Moringa Powder** is not on the website yet. Please share its size(s),
   price(s) and a pack photo, and it can be added in minutes.
2. **Groundnut oil and black pepper photos**: branded placeholder images
   are used for now ("Product photo coming soon"). Please share real pack
   photos to replace `groundnut-oil-placeholder.svg` and
   `black-pepper-placeholder.svg` in `src/assets/images/`.
3. **Ghee pack photo**: the current `ghee.png` label in the repo says
   "Traditional Bilona Cow Ghee". Since the ghee is machine-made, please
   share a photo with the correct label so the website does not show a
   Bilona claim in the picture.
4. **Delivery charge policy**: the site says delivery is confirmed on
   WhatsApp. If you fix a charge (e.g. free above ₹X), it can be shown
   on the site instead.
5. **`.env` in the public GitHub repo**: a `.env` file is visible in the
   public repository. If it contains any API key/password/secret, make
   the repo private and change/rotate that secret. This completed copy
   does not include any `.env` file.
6. Honey is listed as out of stock. When stock is back, change `stock`
   for the two honey items in the catalogue file.

## v2 — Animations + SEO basics (2027-01-01)

Same WhatsApp ordering, prices and claims as v1. Nothing pushed/deployed.

### Animations (light, mobile-friendly, reduced-motion respected)
- Hero: staggered fade/slide entrance, product images gently float.
- Scroll-reveal on home sections and product cards (staggered).
- Product cards lift on hover with image zoom; Add To Cart shows a brief
  "Added ✓" state; cart badge pops when the count changes.
- Slow green marquee strip under the hero: "Pure Cow Ghee • Coconut Oil •
  Groundnut Oil • Whole Pepper • Order on WhatsApp" (pauses on hover).
- Floating WhatsApp button has a subtle pulse ring.
- All animation respects `prefers-reduced-motion`; content is not hidden
  if the scroll observer is unavailable. No mobile horizontal overflow.

### SEO basics
- Per-page title, meta description, canonical URL and social tags for
  home, shop, each product (name + price), cart and checkout
  (`src/hooks/useSeo.ts`).
- `public/robots.txt` and `public/sitemap.xml` (home, shop, all 10
  product pages).
- Structured data: Organization schema in `index.html` (name, logo,
  Instagram, WhatsApp phone; no address/ratings invented) and Product
  schema on each product page (price in INR, in/out of stock).
- Proper social sharing image `public/og-image.png` (1200×630) and
  `public/logo.png`; descriptive image alt text; lazy loading below the
  fold; one H1 per page.

### SEO limits and next steps for Sangeetha
- This is a React single-page app: Google can render JavaScript, but
  other crawlers/social scrapers only see the home-page tags in
  `index.html`. Pre-rendering product pages is a future improvement.
- After deploying: add the site to **Google Search Console**
  (search.google.com/search-console), verify ownership, and submit
  `https://www.aruviorganic.com/sitemap.xml`.
- Create/claim a **Google Business Profile** for Aruvi Organics so the
  business can appear in Google Maps/local search.
- No Google Analytics/Ads tags are included (no IDs were provided, and
  fake IDs must never be used). When ready, a GA4 measurement ID
  (`G-XXXXXXX`) or GTM container ID would be added in `index.html`
  `<head>`, and WhatsApp-button clicks should be tracked as the
  conversion before spending on Google Ads.
