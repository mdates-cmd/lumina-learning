# Phase A Report — Lumina Platform Foundation

Built 2026-06-12 in a remote Claude Code session against
`mdates-cmd/lumina-learning`, branch `claude/happy-edison-3h7vlz`.

## 1. Anti-drift checklist (§14)

**Could not be run verbatim.** Both required pre-reads —
`OPENCLAW-NORTH-STAR.md` and `PLATFORM-NORTH-STAR.md` — live only on
Marlena's local machine and were not reachable from this remote environment
(repo was empty; Google Drive was searched and does not contain them). Per
Marlena's instruction mid-session, the build proceeded using the Phase A
prompt's embedded spec (design tokens, schema table list, RLS pattern,
pricing, routes, copy direction) as the source of truth.

Substitute drift-guard applied instead — the prompt's hard constraints:

- ✅ Repo is canonical: all work committed here, nothing live-edited.
- ✅ Single source of truth: one `.env.example`, one token definition site
  (`globals.css` `:root`), documented in `src/lib/design-tokens.md`.
- ✅ No workarounds shipped: every blocker hit was root-caused (see §6);
  nothing is committed in a known-broken state.
- ✅ Nothing from the "NOT in Phase A" list was built: no AI calls, no
  onboarding flow, no chart computation, no Atlas content, no live Stripe.
- ⚠️ "Read actual files before proposing" could not be honored for the two
  North Star docs — **first action next session: commit both docs to
  `docs/` and reconcile this scaffold against §2/§7/§12/§14.**

## 2. What's deployed

Nothing is deployed yet — this environment has no Vercel, Supabase, or
Stripe credentials. What exists:

- **Repo**: `mdates-cmd/lumina-learning`, branch `claude/happy-edison-3h7vlz`
  (tagged `phase-a-scaffold`). Merge to `main` when you've reviewed.
- **Build**: `pnpm build` green (19 routes), production server smoke-tested.

### Your local deployment steps

1. `cp .env.example .env.local`, then `pnpm install`.
2. `pnpm supabase start` (Docker), `pnpm supabase db reset` to apply the
   migration; copy local URL/keys into `.env.local`. Optionally
   `pnpm supabase gen types typescript --local > src/lib/db-types.ts` to
   replace the hand-authored types.
3. Create a hosted Supabase project; `pnpm supabase link` +
   `pnpm supabase db push`.
4. In Stripe **test mode**, create products $49/month and $490/year; put the
   price IDs, secret key, and webhook secret in env. Point the webhook at
   `/api/stripe/webhook` (events: `checkout.session.completed`,
   `customer.subscription.updated`, `customer.subscription.deleted`).
5. `pnpm dlx vercel --prod`, set all env vars from `.env.example` in Vercel.

## 3. Acceptance criteria

| Criterion | Status |
| --- | --- |
| Landing renders, hero speaks to adults + families | ✅ verified (local prod build) |
| Marketing nav links work (manifesto, pricing, atlas) | ✅ verified |
| Email + password signup | 🟡 code complete; needs Supabase project |
| Confirmation email flow | 🟡 code complete (`/auth/callback`); needs Supabase |
| Signed-in user lands at `/dashboard` with sidebar | 🟡 code complete; needs Supabase |
| `/account` shows info + sign out | 🟡 code complete; needs Supabase |
| Pricing → Stripe Checkout (test) | 🟡 code complete; needs Stripe test keys |
| Webhook updates `subscription_status` | 🟡 code complete; needs webhook secret |
| Billing page reflects subscription | 🟡 code complete |
| Sign out works; protected routes redirect to `/login` | ✅ redirect verified; sign-out needs Supabase |
| RLS enforced (cross-user query check) | 🟡 policies written on all 9 tables; verify in SQL editor after deploy |
| Vercel production deploy green | ⬜ pending your credentials |

🟡 = implemented and compiling, but end-to-end verification requires the
external services this environment cannot reach.

## 4. Diff summary

- ~50 source files, ~3,500 lines of TypeScript/SQL/CSS (excluding lockfile).
- Stack: Next.js **16** (App Router, Turbopack), Tailwind **4**, shadcn/ui
  (vendored), Supabase (`@supabase/ssr`), Stripe, Framer Motion, zod +
  react-hook-form, `ai` SDK packages pre-installed for Phase B.
- Key areas: `supabase/migrations/0001_initial_schema.sql` (9 tables, RLS on
  all, signup trigger), `src/lib/supabase/*` (server/browser/admin clients +
  session proxy), `src/app/(marketing)` (landing, manifesto, pricing, atlas,
  privacy, terms), `src/app/(auth)` (login, signup, forgot/update password),
  `src/app/(app)` (dashboard, account, billing), `src/app/api/stripe/*`
  (checkout + webhook), design tokens in `globals.css` +
  `src/lib/design-tokens.md`.

## 5. Open questions for Marlena (max 5)

1. **Commit the North Star docs** (`PLATFORM-NORTH-STAR.md`,
   `OPENCLAW-NORTH-STAR.md`) into `docs/` so remote sessions can read them —
   the schema's column-level details were inferred and must be checked
   against §7.
2. The **Lovable HTML reference** was never provided. The visual identity
   here comes from the prompt's tokens alone. Want a follow-up pass against
   the Lovable file once it's shareable?
3. Typography decision locked as **Fraunces** (Tiempos self-hosting blocked
   by licensing). Confirm or veto.
4. This work targeted the prompt's `C:/Users/marle/lumina` but lives in
   `mdates-cmd/lumina-learning` — is this repo the canonical home going
   forward?
5. Subscription gating: middleware currently gates on *authentication* only.
   Should an unsubscribed user see the dashboard (current behavior) or be
   walled to `/pricing` after onboarding?

## 6. Out-of-scope findings

- The current shadcn CLI fetches from `ui.shadcn.com`, which this
  environment's network policy blocks; components were vendored from the
  official GitHub source instead (identical outcome). Allowlist
  `ui.shadcn.com` for future remote sessions, or keep vendoring.
- Supabase local stack cannot run remotely: its image registry CDN is
  blocked and Docker Hub anonymous pulls are rate-limited. DB verification
  is local-only for now.
- Next.js 15 was superseded — scaffold is Next 16; `middleware.ts` is
  deprecated there, so the session-refresh gate lives in `src/proxy.ts`.
- shadcn's `toast` component is deprecated upstream in favor of `sonner`,
  which is what's installed.
- The default `.gitignore` (`.env*`) would have silently excluded
  `.env.example`; fixed with a negation rule.
- Forgot-password originally had no page to set the new password; added
  `/update-password` to complete the loop.

## 7. Phase B handoff — needed before AI agent work

1. North Star docs committed to `docs/` (see Open Question 1).
2. Framework markdown files for each coaching agent (life, couples,
   finance) — Marlena drafts; the `conversations.agent` enum already
   reserves their names plus `quest`, `builder`, `onboarding`.
3. Problem Atlas seed entries — `problem_atlas` table is live with a
   `published` flag; the page shell renders an empty state until rows exist.
4. `ANTHROPIC_API_KEY` (and optionally `OPENAI_API_KEY`) env vars; the
   Vercel AI SDK + provider packages are already installed.
5. Onboarding interview design (the "Continue your onboarding" CTA on the
   dashboard is wired to nothing, by design).
6. Decision on Swiss Ephemeris integration for `charts.computed`.
7. Stripe customer portal for self-serve plan management (billing page
   currently read-only).
