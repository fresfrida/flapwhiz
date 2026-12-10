# PlayWhiz handoff

- What it is: kids' maths game PWA. Pick bird or car, × or ÷, a table 2-12; fly or drive through the hole with the right answer. 3 lives. Scores save to Supabase; /leaderboard for a big screen; Stripe test-mode unlock for 2 blue skins.
- Branch: `event/playwhiz` (all work). `main` = README stub until the PR is merged.
- Deploy: Vercel project `playwhiz` (CLI-linked; not yet connected to GitHub). Previews per deploy; production not updated since the first scaffold deploy.
- Checks: `npm run lint && npm run typecheck && npm run build`.
- Env: see `.env.example` (names only). Supabase SQL applied by the Owner: tables `scores`, `profiles` + grants.
- Known risks: see `docs/KANBAN.md` Backlog (security to-do).

## For a new Coder session
- Repo: github.com/fresfrida/playwhiz (renamed from flapwhiz, moved from builderDay; local folder `builderDay/`), branch `main`. Never commit to main directly; never force-push.
- Where things are: game rules `src/config/`, pure logic `src/game/`, Supabase/API calls `src/data/`, UI `src/screens/` + `src/components/`, shared types `shared/types.ts`, server functions `api/`.
- Checks before every report: `npm run lint && npm run typecheck && npm run build`.
- Scratch, screenshots, briefs and reports go in `../advisor/`, never the repo.
- Last verified state: 860840f, lint/typecheck/build pass.
