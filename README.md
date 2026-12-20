# Goodweather Supply

A responsive mock storefront for the Quickeee engineering assignment. It follows a five-screen shopping flow: product listing, bag, coupons, checkout, and payment success.

## Stack

- React 19 and Vite
- Plain CSS with responsive layouts
- Local JSON-style product and coupon data
- Browser localStorage for the bag, coupon, wishlist, and last used payment method
- No backend and no payment gateway

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it using `npm run preview`.

## Cloudflare deployment

The storefront is deployed as a static-assets Worker at `https://goodweather-supply.kumarbabu9041.workers.dev`. The initial build was uploaded directly from Cloudflare's Workers & Pages dashboard.

The repository includes a Wrangler configuration for repeat deployments. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` locally, then run:

```bash
npm run deploy:cloudflare
```

For Wrangler, the token needs **Workers Editor** access scoped to this Worker. It does not need Zone access unless you later attach a custom domain.

## Design direction

Goodweather is a fictional outdoor supply shop for small escapes: warm paper, pine green, a flash of orange, oversized editorial type, trail-map details and a calm checkout. Product discovery gets the expressive layouts; checkout gets a quieter, more structured rhythm.

## Decisions and trade-offs

- The bag and wishlist are persisted locally so refreshing the app keeps the flow intact.
- All money calculations live in one pricing helper, including delivery, minimum spends, percentage caps and coupon discounts.
- Payment is only a front-end simulation. Card fields are transient and are never written to storage. UPI ID `fail@upi` intentionally follows the retry path.
- Product photography loads from Unsplash, so images need an internet connection. Product and offer data remain available locally.
- The delivery address is sample data; changing it opens a local mock form and does not submit anywhere.

## Flow notes

- Add a product with a colour or size choice from the product card.
- Browse categories, search and sort by price or discount.
- Change variants and quantities in the bag; remove with a short undo window.
- Coupon codes include `FIRSTTRAIL`, `GOODWEATHER15`, `WEEKENDER`, `CAMP100`, and `FRESH_AIR`.
- Checkout supports UPI, card, net banking, and cash on delivery under ₹5,000. Use sample card values; nothing is transmitted.
- A successful payment creates a local order confirmation and receipt. “Keep wandering” clears the bag and coupon.

## Submission follow-up

Capture mobile and desktop screenshots, record the short end-to-end demo, and publish the repository with incremental commits.
