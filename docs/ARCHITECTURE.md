# PlayWhiz architecture

Maths game PWA for kids. Phone layout for players, wide layout for the leaderboard screen.

## Where each piece runs

| Piece | Runs on | Notes |
|---|---|---|
| Pages (game, picker, leaderboard) | Vercel static hosting (Vite build, PWA service worker) | SPA; `/leaderboard` rewritten to `index.html` by `vercel.json` |
| Server functions | Vercel Functions, Node.js 24 runtime, `api/*.ts` | `api/checkout.ts` creates a Stripe Checkout session; `api/confirm-unlock.ts` checks the paid session and sets the unlock flag |
| Database and auth | Supabase (hosted Postgres + Auth, anonymous sign-in) | Tables `scores`, `profiles`; Row Level Security on both; setup SQL in `docs/sql/` |
| Payments | Stripe Checkout, TEST MODE only | No webhook: unlock is confirmed server-side on return from Checkout |
| Background jobs | none | |

## Data flow

1. App loads, signs in anonymously with Supabase (session kept in the browser). The game works even if this fails.
2. Player picks avatar, topic, times table. Game logic (`src/game/`) makes each question, the right answer and 3 wrong ones. Pure code, no network.
3. Run ends (0 lives) → `src/data/scores.ts` inserts one `scores` row (RLS: `user_id = auth.uid()`).
4. Leaderboard page reads today's `scores` rows (since the viewer's local midnight, up to 1000) every 3 seconds (public read via RLS), keeps each player's best run, and shows the top 10 plus the class total (`src/data/scores.ts`, `src/data/board.ts`).
5. Unlock: browser → `POST /api/checkout` (with the user's Supabase access token) → server verifies the token, creates a Checkout session with `client_reference_id = user id` → browser goes to Stripe → returns to `/pick?unlock=<session_id>` (cancel returns to `/pick?unlock=cancelled`) → browser → `POST /api/confirm-unlock` → server retrieves the session from Stripe, checks `payment_status = paid` and the user id, then sets `profiles.extra_skins_unlocked = true` with the service role key.

## Config and secrets (env vars only, never committed)

- Browser: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (public by design; RLS protects data).
- Server only: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY` (test key, `sk_test_...`).
- Redirect URLs are built from the request origin, so previews and production both work.

## Code layout

- `shared/types.ts`: DB rows and API payloads, imported by both `src/` and `api/`.
- `src/config/`: game rules and prices (lives, table range, speeds, skins, unlock price).
- `src/game/`: pure game logic (questions, answers, lanes). No React.
- `src/data/`: Supabase and API calls behind named functions.
- `src/components/`, `src/screens/`: UI only.

## Pinned versions (exact, no ranges)

Node 24.x, vite 8.4.2, react / react-dom 19.3.1, @vitejs/plugin-react 6.3.1, vite-plugin-pwa 2.0.0,
@supabase/supabase-js 2.120.0, stripe 23.3.0, typescript 5.9.3 (typescript-eslint supports < 6.1).

## Deploy risks

- Vercel preview URLs sit behind Vercel login by default (Deployment Protection). A public judge URL needs protection off for previews, or a production deploy.
- Anonymous sign-in must be switched on in the Supabase dashboard.
- Anonymous users lose their unlock if they clear the browser. Fine for a demo; real accounts later.
- Smoothness: game loop on `requestAnimationFrame`, per-frame state in refs, movement by CSS transforms; React state changes once per question, not per frame.
