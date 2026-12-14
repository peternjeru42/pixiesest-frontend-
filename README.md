# Droptop — Photography Client Galleries

A lean, premium photography client gallery platform — admin studio + public client galleries.

Stack: Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn-style components · Lucide icons.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Regional pricing

The landing page and `/pricing` render regional plans on the server. Set `API_BASE_URL` to the server-reachable Django API and set `REGIONAL_PRICING_PROXY_SECRET` to the same strong value used by the backend. Kenya (`KE`) receives fixed KES plans; unknown countries fall back to the international USD catalog. Regional responses are dynamic and use `no-store` caching.

## Routes

### Auth
- /login · /register · /forgot-password · /reset-password · /verify-email

### Admin
- /dashboard · /dashboard/storage · /dashboard/activity · /dashboard/downloads · /dashboard/favorites
- /collections · /collections/new · /collections/[id] (+ sets, media, settings, settings/privacy, settings/downloads, settings/design, favorites, downloads, activity)
- /folders · /folders/new · /folders/[id]
- /sets/[id] · /sets/[id]/media · /sets/[id]/upload
- /media · /media/[id]
- /favorites · /downloads · /activity
- /profile · /profile/stats

### Public gallery
- /galleries/[slug] · /galleries/[slug]/access · /galleries/[slug]/sets/[setSlug]
- /folders/[slug]/public
- /favorites/[token]
- /download-jobs/[id]

## Mock data

All data is mocked in `lib/mock-data.ts`. The API layer in `lib/api/*` returns promises so it is trivial to swap to a Django REST backend.
