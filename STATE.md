# Working State

Running handoff notes. Claude Code sessions are not shared between devices —
this file is how context moves. Update it at the end of a working session;
read it at the start of one.

---

## 2026-09-21 — Cloud-first setup for iPad work

**Why:** Local WSL terminal sessions on the workstation kept getting
terminated, and travel makes the workstation unreachable. Moving the
development loop entirely to Claude Code on the web so no local machine is
in the critical path.

**Done this session:**
- `CLAUDE.md` — project context, loads automatically in every future session
- `.claude/hooks/session-start.sh` + `.claude/settings.json` — SessionStart
  hook runs `npm install` on web sessions so a fresh container is ready to work
- This file

**Validated:** `npm install` via the hook, `npx tsc --noEmit` clean,
`npm run build` succeeds (540 kB bundle, over Vite's 500 kB warning threshold —
not fixed, noted below).

**Still open:**
1. **Env vars not yet set in the web environment.** Until `GEMINI_API_KEY`,
   `SUPABASE_URL`, and `SUPABASE_PUBLISHABLE_KEY` are configured at
   claude.ai/code, builds in web sessions inline empty strings — the site
   builds fine but RanchAI and form submission are inert.
2. **`.env.example` is incomplete** — missing the four server-side vars that
   `api/notify-submission.ts` reads (`SUBMISSION_WEBHOOK_SECRET`,
   `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM`).
3. **Bundle is 540 kB**, past Vite's warning threshold. No code splitting yet.
4. **`README.md` is still the AI Studio boilerplate** — references a
   `.env.local` GEMINI_API_KEY setup and an ai.studio link, and does not
   mention Supabase, Vercel, or the `api/` function.
5. **Merge to `main`.** The SessionStart hook only applies to future sessions
   once it is on the default branch.
