# PlayWhiz handoff

- What it is: kids' maths game PWA. Pick bird or car, × or ÷, a table 2-12; fly or drive through the hole with the right answer. 3 lives. Scores save to Supabase; /leaderboard for a big screen; Stripe test-mode unlock for 2 blue skins.
- Branch: `main` = 49ed46f (event/playwhiz and fix/repo-links merged). No `dev` branch yet. New work goes on a branch from `origin/main`, merged into main by PR on the Owner's approval.
- Deploy: Vercel project `playwhiz` (CLI-linked; not connected to GitHub, so a merge does not deploy). Production https://playwhiz.vercel.app is deployed by hand.
- Checks: `npm run lint && npm run typecheck && npm run build`.
- Env: see `.env.example` (names only). Supabase SQL applied by the Owner: tables `scores`, `profiles` + grants. The same SQL is in `docs/sql/` for setting up a new project.
- Known risks: see `docs/KANBAN.md` Backlog (security to-do).

## For a new Coder session
- Repo: github.com/fresfrida/playwhiz (renamed from flapwhiz, moved from builderDay; local folder `builderDay/`), branch `main`. Never commit to main directly; never force-push.
- Where things are: game rules `src/config/`, pure logic `src/game/`, Supabase/API calls `src/data/`, UI `src/screens/` + `src/components/`, shared types `shared/types.ts`, server functions `api/`.
- Checks before every report: `npm run lint && npm run typecheck && npm run build`.
- Scratch, screenshots, briefs and reports go in `../advisor/`, never the repo.
- Last verified state: 3df6b2b, lint/typecheck/build pass.
