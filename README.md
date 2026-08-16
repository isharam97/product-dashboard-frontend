# Product Dashboard Frontend

Next.js App Router frontend for the Laravel product API. Pages are rendered on the server (SSR). Tailwind is used for a simple, calm layout.

## Setup

From the repository root:

```bash
cd product-dashboard-frontend
copy .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The Laravel API must already be running at `http://127.0.0.1:8000`.

`.env.local`:

```env
LARAVEL_API_URL=http://127.0.0.1:8000/api
```

Seeded login:

- Email: `admin@example.com`
- Password: `password`

## Auth approach

The browser never stores the Passport token in `localStorage`. Login is a Server Action: Next.js calls Laravel, then saves the token in an **httpOnly cookie**. Server Components send `Authorization: Bearer` when fetching products.

- Unauthenticated visits to `/products` are redirected to `/login`
- Invalid or expired tokens clear the cookie and send the user back to login
- Logout revokes the API token and deletes the cookie

## Routes

| Path | Rendering | Purpose |
|------|-----------|---------|
| `/login` | Server page + form | Sign in |
| `/products` | SSR | Dashboard: search, filter, sort, pagination |
| `/products/new` | SSR | Create product and optional image |
| `/products/[id]` | SSR, dynamic routing | Product detail |
| `/products/[id]/edit` | SSR | Update product and image |

Search, category, price range, sort, and page live in the URL query string so the dashboard can render on the server.

## Image handling

Images are uploaded as `multipart/form-data` through Server Actions to `POST /api/products` or `POST /api/products/{id}/image`. The API returns `image_url`, which the dashboard and detail page render directly.

## Architectural choices

- **BFF (Backend for Frontend)** — Next.js is the only origin the browser talks to for auth; Laravel stays a JSON API.
- **Server Components by default** — data is loaded on the server; client components are limited to forms.
- **URL-driven filters** — Apply uses client-side navigation so the page does not fully reload; the list still loads from the server using the query string.
- **Minimal UI** — stone colors, borders, and text. No charts, shadows, or extra animation.
