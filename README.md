# R2S2 · website + app (review build)

One Next.js project serves both experiences:

| What | URL path |
|---|---|
| Website | `/` (collections, product pages, size guide, festivals, My Thakurji, checkout) |
| App (phone-frame prototype) | `/app` (Aaj, Shop, Darshan, Thakurji, Bag) |
| API | `/api/products`, `/api/search`, `/api/festivals`, `/api/size-finder`, `/api/orders` |

## Deploy on Vercel

1. Unzip, then either push the folder to a GitHub repo and import it at vercel.com/new, or run `npx vercel` inside the folder.
2. Framework preset: **Next.js** (auto-detected). Build command `next build`, no environment variables needed.
3. Node.js 20.9 or newer (Vercel's default is fine).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3020
```

## Notes for reviewers

- This is a prototype: there is no database or payment gateway. Payments are simulated.
- Orders are validated by the server. A copy is kept in the shopper's browser, so the order
  confirmation and tracking pages work on Vercel's serverless functions.
- Bag, wishlist, saved Thakurji sizes and currency are stored in the browser (localStorage).
- Product images in `public/img/p` are AI-generated studio renders made for this prototype (45 R2S2 pieces).
  Other photos in `public/img` are from Pexels, for review only.
- Login is simulated: no SMS is sent, and any 4-digit code signs you in.
