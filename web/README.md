# Guidr marketing site

Single-page marketing landing page for Guidr. Next.js (App Router) + Tailwind CSS v4,
deployed on Vercel, with waitlist submissions stored in Convex.

## Stack

- **Next.js 15** (App Router, Turbopack) — statically rendered single page
- **Tailwind CSS v4** — brand tokens declared in `app/globals.css` via `@theme inline`
- **Convex** — `waitlist` table (`email`, `company`, `submittedAt`) written by the
  `waitlist:join` mutation in `convex/waitlist.ts`
- **IBM Plex Sans / IBM Plex Mono** — loaded through `next/font/google`

Brand colors and type come from `public/brand/brand-tokens.md`. Do not introduce
colors outside those tokens.

## Local development

```bash
npm install

# Writes CONVEX_DEPLOYMENT and NEXT_PUBLIC_CONVEX_URL into .env.local
npx convex dev

npm run dev
```

## Environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_CONVEX_URL` | Convex deployment the browser client connects to |
| `CONVEX_DEPLOY_KEY` | Used by the Vercel build to deploy Convex functions |
| `NEXT_PUBLIC_SITE_URL` | Optional. Absolute base URL used for Open Graph images |

## Deploying

Vercel is configured with the project root directory set to `web/` and the build
command below, so Convex functions and the site deploy together:

```bash
npx convex deploy --cmd 'npm run build'
```

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
