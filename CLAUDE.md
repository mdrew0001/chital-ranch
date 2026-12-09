# Chital Ranch

Marketing site for Chital Ranch, which does business as **CR Fallow**
(chocolate fallow deer breeder, Floresville, TX). Static React SPA on Vercel,
with one serverless function for form-submission email alerts.

## Harnus

This repository is one of the areas overseen by **Harnus**, Michael's business
agent ("the god of productivity"). Harnus's master instructions and task list
are in Google Drive under `Claude / Harnus`: **1 - Harnus Instructions** and
**2 - Open Items**. Read them through the Google Drive connector, check website
items in Open Items before starting work here, and follow their hard rules.
For this repo, the most important rule is that merging to `main` ships the
live site, so it needs Michael's OK.

Live services:
- Supabase project **CR Fallow** (ref `jfgpcmtmziocxagpenmp`) holds
  `form_submissions`. Free-tier projects pause after about a week idle, which
  breaks the forms. Check its status first if submissions stop arriving.
- Vercel team `michael-drews-projects-5c52a6f2`.

## Stack

- **Vite 6** + **React 19** + TypeScript (`~5.8`), ESM (`"type": "module"`)
- **react-router-dom 6.30** with `BrowserRouter` (real URLs like `/sale`).
  Until 2026-12 the site used hash URLs (`/#/sale`); `index.tsx` redirects
  those. `vercel.json` rewrites unknown paths to `index.html`.
- `lucide-react` for icons
- **Tailwind CSS 3** as a PostCSS build step: theme tokens in
  `tailwind.config.js`, directives and base styles in `index.css`.
- **SEO:** per-page title, description and share image live in
  `seo/pages.json`. `components/PageMeta.tsx` applies them on navigation, and
  `scripts/prerender-meta.mjs` (run by `npm run build`) writes a static
  `dist/<page>/index.html` per route plus `sitemap.xml` and `robots.txt`.
  **Add a new route to `seo/pages.json` too.**
- **Vercel Analytics** (`@vercel/analytics`) for visitor stats
- **Supabase** (`@supabase/supabase-js`) receives contact + visit form submissions
- **Vercel AI Gateway** (`ai` SDK, model `google/gemini-2.5-flash`) powers the
  chat assistant from `api/ranch-ai.ts`
- **Vercel** hosts the site and `api/` serverless functions

## Commands

```bash
npm install        # install deps (the SessionStart hook does this on web)
npm run dev        # vite dev server on port 3000, host 0.0.0.0
npm run build      # production build to dist/ + per-page HTML, sitemap
npm run preview    # serve the built output
npx tsc --noEmit   # typecheck — there is no lint script
```

**There is no test suite and no linter.** `npx tsc --noEmit` is the only
automated check; run it before committing. `npm run build` is the fuller check.

## Layout

```
App.tsx                      route definitions
index.tsx                    React entry point
index.html                   HTML shell
index.css                    Tailwind directives + base styles
seo/pages.json               per-page titles, descriptions, share images
data/for-sale-listings.json  For Sale listings, one row per listing (sheet-ready);
                             services/forSaleListings.ts validates and loads them
scripts/prerender-meta.mjs   post-build: per-page HTML, sitemap.xml, robots.txt
components/contactIntent.ts  openContact(): scroll to + pre-fill footer form
components/                  page + section components (Hero, Herd, ForSale,
                             Contact, Visit, About, RanchAI, Navigation, ...)
components/landing/          standalone landing pages
services/geminiService.ts    chat client (calls api/ranch-ai)
services/submissionsService.ts  writes form submissions to Supabase
api/notify-submission.ts     Vercel serverless fn — emails on new submission
api/ranch-ai.ts              Vercel serverless fn — chat assistant via AI Gateway
public/                      static assets
Images to use/               raw source media (excluded from deploy)
```

## Environment variables

Vite does **not** use the usual `VITE_` prefix here. `vite.config.ts` uses
`loadEnv` + `define` to inline values at build time, so **anything listed in
`define` is public**. Only browser-safe values belong there:

| Variable | Used by |
|---|---|
| `SUPABASE_URL` | `services/submissionsService.ts` |
| `SUPABASE_PUBLISHABLE_KEY` | `services/submissionsService.ts` |

The Supabase publishable key is safe in the browser: the anon role has
`INSERT` on `form_submissions` and nothing else.

These are **server-side only** (Vercel env, never the bundle) and are read by
the functions in `api/`:

- None for the chat assistant: `api/ranch-ai.ts` calls Gemini through
  **Vercel AI Gateway**, which authenticates with the deployment's OIDC token.
  Until 2026-12 a `GEMINI_API_KEY` was inlined into the client bundle; that
  key was public and must be deleted at aistudio.google.com/apikey and from
  the Vercel env. Locally, use `vercel env pull` or `AI_GATEWAY_API_KEY`.
- `SUBMISSION_WEBHOOK_SECRET`: shared secret the Supabase webhook presents
- `RESEND_API_KEY`: Resend transactional email
- `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM`: alert addresses

Never add a secret to `define`. Locally, copy `.env.example` to `.env.local`.

`vercel.json` sets security headers (HSTS, nosniff, frame denial, referrer and
permissions policies). There is no Content-Security-Policy yet.
`vercel.json` also holds the SPA rewrite and the daily `/api/keep-alive` cron.

## Deploy

Vercel builds from git. `.vercelignore` keeps `Images to use/` (raw media) out
of the upload. Merging to `main` is what ships.

## Conventions

- Commit subjects are written in the imperative, describing the user-visible
  change ("Feature HD (Hippity Dippity) with new photo and name"), not the
  mechanics. Keep that voice.
- Deer and animal names are real and specific — verify spelling against the
  existing copy before changing any of them.
