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
- **react-router-dom 6.30** for routing, `lucide-react` for icons
- **Tailwind via CDN** — configured inline in `index.html`, not a build step.
  There is no `tailwind.config.js` on disk; edit the `tailwind.config` object
  in `index.html` to change theme tokens.
- **Supabase** (`@supabase/supabase-js`) receives contact + visit form submissions
- **Vercel AI Gateway** (`ai` SDK, model `google/gemini-2.5-flash`) powers the
  Ranger chat assistant from `api/ranch-ai.ts`
- **Vercel** hosts the site and `api/` serverless functions

## Commands

```bash
npm install        # install deps (the SessionStart hook does this on web)
npm run dev        # vite dev server on port 3000, host 0.0.0.0
npm run build      # production build to dist/
npm run preview    # serve the built output
npx tsc --noEmit   # typecheck — there is no lint script
```

**There is no test suite and no linter.** `npx tsc --noEmit` is the only
automated check; run it before committing. `npm run build` is the fuller check.

## Layout

```
App.tsx                      route definitions
index.tsx                    React entry point
index.html                   HTML shell + inline Tailwind config
components/                  page + section components (Hero, Herd, ForSale,
                             Contact, Visit, About, RanchAI, Navigation, ...)
components/landing/          standalone landing pages
services/geminiService.ts    Ranger chat client (calls api/ranch-ai)
services/submissionsService.ts  writes form submissions to Supabase
api/notify-submission.ts     Vercel serverless fn — emails on new submission
api/ranch-ai.ts              Vercel serverless fn — Ranger chat via AI Gateway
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

- None for the Ranger chat assistant: `api/ranch-ai.ts` calls Gemini through
  **Vercel AI Gateway**, which authenticates with the deployment's OIDC token.
  Until 2026-12 a `GEMINI_API_KEY` was inlined into the client bundle; that
  key was public and must be deleted at aistudio.google.com/apikey and from
  the Vercel env. Locally, use `vercel env pull` or `AI_GATEWAY_API_KEY`.
- `SUBMISSION_WEBHOOK_SECRET`: shared secret the Supabase webhook presents
- `RESEND_API_KEY`: Resend transactional email
- `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM`: alert addresses

Never add a secret to `define`. Locally, copy `.env.example` to `.env.local`.

`vercel.json` sets security headers (HSTS, nosniff, frame denial, referrer and
permissions policies). There is deliberately no Content-Security-Policy yet,
because Tailwind is loaded from a CDN with an inline config.

## Deploy

Vercel builds from git. `.vercelignore` keeps `Images to use/` (raw media) out
of the upload. Merging to `main` is what ships.

## Conventions

- Commit subjects are written in the imperative, describing the user-visible
  change ("Feature HD (Hippity Dippity) with new photo and name"), not the
  mechanics. Keep that voice.
- Deer and animal names are real and specific — verify spelling against the
  existing copy before changing any of them.
