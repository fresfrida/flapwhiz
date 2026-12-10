# PlayWhiz kanban

- Done: landing page; game loop (bird + car, × and ÷, tables 2-12, tap or steer, 3 lives); levels (faster every 5 right answers); teaching on mistakes (correct fact shown, missed facts asked again); practice report on game over; anonymous sign-in + score save; classroom /leaderboard (today only, best run per player, class total, 3 s refresh); Stripe test-mode unlock of blue skins; background music and sound toggle; PWA + offline banner; freeze-review demo fixes and polish; repo moved to fresfrida/playwhiz; setup SQL in docs/sql.
- Doing: none.
- Backlog: server-checked scores (fake-score risk); DB-enforced paid skins; captcha/rate limit on anonymous sign-in; generic Stripe error text; emoji-safe nickname cut; Supabase Realtime leaderboard; connect Vercel to GitHub; automated tests for the question generator; real-phone testing; leaderboard read drops the newest runs once a day has more than 1000 (`fetchTodayScores` in `src/data/scores.ts` reads oldest first); set up a `dev` branch.
- Blocked: none.
