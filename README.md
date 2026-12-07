# Dynamic Kicks — storefront

Navy-and-gold footwear shop for Dynamic Kicks (Nigeria) with a WhatsApp checkout.

## What is included

- **Storefront** (`/`) — hero with "Deals on" categories, searchable catalog, category filters
  (Sneakers, Corporate shoes, Palm slippers, Sandals), size selection, favourites and a bag drawer.
- **Catalog in PostgreSQL** — products live in the `products` table and are seeded automatically on
  first run, so you can edit prices/stock without touching code.
- **Persistent bag** — the bag survives page reloads via `localStorage`.
- **WhatsApp checkout** — `POST /api/orders` saves the order (with server-side price recalculation),
  then returns a `wa.me` link pre-filled with the order summary, customer details and order reference.
  If the API is unreachable the storefront still builds the WhatsApp link locally.
- **Admin back office** (`/admin`) — enter `ADMIN_TOKEN` to see every order, its items, customer
  details and totals, update the status (new → confirmed → dispatched → delivered / cancelled) and
  message the customer on WhatsApp in one click.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection string. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | recommended | Business WhatsApp number, e.g. `+2348114386070`. Checkout redirects to `https://wa.me/2348114386070`. Defaults to the same number if unset. |
| `ADMIN_TOKEN` | yes for `/admin` | Secret key that unlocks the admin panel and order APIs. |
| `NEXT_PUBLIC_SITE_URL` | optional | Public URL used for SEO/share previews. |

Copy `.env.example` to `.env` and fill in the values.

## Running locally

```bash
npm install
npx drizzle-kit push   # creates the products / orders / order_items tables
npm run dev
```

## Deploying (Vercel + managed Postgres)

1. Create a Postgres database (Neon, Supabase, Railway, Render…) and copy its connection string.
2. Import this repository into Vercel.
3. Add the environment variables above in **Project → Settings → Environment Variables**.
4. Set the build command to `npm run build` and run `npx drizzle-kit push` once against the hosted
   database (locally with `DATABASE_URL` pointing at it, or as a postinstall/release step).
5. Deploy. Open `/` for the shop and `/admin` for orders.

The catalog seeds itself on the first request, so the store is never empty after deploy.

## Where to change things

- **Products / prices / images** — the `products` table (or the seed list in `src/lib/catalog.ts`).
- **Delivery fee and free-delivery threshold** — `DELIVERY_FEE` and `DELIVERY_THRESHOLD` in
  `src/lib/catalog.ts`.
- **Phone numbers** — `NEXT_PUBLIC_WHATSAPP_NUMBER` (env) and `PHONE_NUMBER_DISPLAY` /
  `WHATSAPP_NUMBER_DISPLAY` in `src/lib/catalog.ts`.
- **Branding** — `src/app/globals.css` (navy `#101b2c`, gold `#d9bd70`) and
  `public/images/dynamic-kicks-logo.svg`.
