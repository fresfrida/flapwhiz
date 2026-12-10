# PlayWhiz decisions (2026-12-10)

- Anonymous sign-in + nickname, no email: kids have no email; zero-step start. Tradeoff: unlock lost if browser data is cleared. Final for the demo.
- Stripe unlock confirmed on return (server retrieves the paid session), no webhook: less setup. Tradeoff: a player who closes the tab before returning is not unlocked until they return. Tentative.
- Pink skins free, blue skins paid: uses the Owner's art. Final.
- DOM + CSS transforms + requestAnimationFrame, per-frame state in refs: smooth without a canvas. Final.
- TypeScript 5.9.3 (not 7.x): typescript-eslint support; lint is oxlint from the Vite template. Tentative.
- Light branching: one event branch, one PR to main at the end. Final for the hackathon.
- Repo moved from fresfrida/builderDay to fresfrida/flapwhiz, then renamed fresfrida/playwhiz (2026-12-10): one public home named after the app. Tradeoff: the old builderDay repo stays public until the Owner archives it. Final.
- Setup SQL kept as run-once scripts in `docs/sql/`, not Supabase CLI migrations (2026-12-10): the live database was set up by hand in the SQL editor. Tradeoff: no automated migration history yet. Tentative.
