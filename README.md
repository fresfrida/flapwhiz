<p align="center"><img src="docs/poster.png" alt="PlayWhiz poster: Times tables, flying high. Scan to play." width="420"></p>

# PlayWhiz

**A game for primary school kids to practise multiplication and division: fly a bird or drive a car and pick the right answer.** No sign-up, no downloads, no ads. Open the link and play.

Coming soon: more subjects.

**Play it now: [playwhiz.vercel.app](https://playwhiz.vercel.app)** (works on phones, tablets and laptops, and can be added to the home screen)

| At a glance | |
|---|---|
| Who it is for | Children practising multiplication and division, at home or in class |
| What they practise | × and ÷, any times table from 2 to 12 |
| Sign-up | None. Players type a nickname; the app signs them in silently |
| Class leaderboard | A big-screen page for the classroom projector: today's top 10 (each player's best run) and the class total, updates every 3 seconds |
| Extras | Two blue avatars, unlocked with a Stripe payment in **test mode** (no real money) |
| Built for | A 75-minute solo hackathon build on 10 December 2026 |

## Why we made it

Times tables stick through practice, and practice sticks when it feels like play. Worksheets don't feel like play. A quick game a child can start in three taps does, and a leaderboard on the classroom screen turns ten minutes of drills into a friendly race.

> Pick a player, pick a table, fly through the right answer.

## How it works for a player

1. **Pick a player:** the pink bird or the pink car.
2. **Pick the maths:** × or ÷, and a times table from 2 to 12.
3. **Play:** a question appears at the top, and a wall with 4 numbered holes (or 4 tunnels for the car) moves toward you. Tap the right number, or steer left and right. Right answer: you fly through and score. Wrong answer: you lose one of 3 lives, the full correct fact is shown, and that question comes back a few turns later. Every 5 right answers the level goes up and the walls come faster.
4. **Out of lives:** your score is saved to the class leaderboard, and a practice report shows how many you got right and the facts to practise next.

The questions and the three wrong answers are made by the game itself, so every round is fresh. No AI and no teacher uploads are needed.

## For teachers

Open **[playwhiz.vercel.app/leaderboard](https://playwhiz.vercel.app/leaderboard)** on the classroom screen. It shows today's top 10 (each player's best run since midnight) in large, high-contrast text that can be read from the back of the room, plus the class total of right answers today, and refreshes every 3 seconds as children finish their runs. Print the poster above (it has a "Scan to play" QR code) so children can join from a tablet.

## What makes it feel good to play

- **Smooth on phones.** The game moves the walls and the player with the browser's animation clock and CSS movement, and only redraws the screen when a question changes, not on every frame.
- **Clear feedback.** A star burst on a right answer, a puff of smoke and the right hole shown in green on a wrong one.
- **Friendly sound.** An original background tune, off by default, with a speaker button to turn it on.
- **Honest states.** Loading, empty, offline and "couldn't save" screens all say what is happening. The game still plays offline; only saving needs a connection.

## How it is built

```
Phone or laptop (React app, installable PWA)
  ├─ game logic in the browser: questions, answers, lives, score
  ├─ Supabase: silent sign-in, saves one score per run, reads today's scores for the leaderboard
  └─ Vercel server functions
       ├─ /api/checkout        creates a Stripe Checkout page (test mode only)
       └─ /api/confirm-unlock  asks Stripe if it was paid, then unlocks the blue avatars
```

| Part | Job | Where |
|---|---|---|
| Game logic | Makes each question and 3 wrong answers, runs the lanes | `src/game/` |
| Game rules | Lives, tables, speeds, prices in one place | `src/config/` |
| Data access | Every Supabase and API call | `src/data/` |
| Screens | Landing, picker, game, game over, leaderboard | `src/screens/`, `src/components/` |
| Server functions | Stripe checkout and unlock check | `api/` |
| Shared types | Database rows and API messages, used by both sides | `shared/types.ts` |

### Design decisions

| Decision | Why | Trade-off |
|---|---|---|
| Silent anonymous sign-in plus a nickname | Children don't have email; zero steps to start | Clearing the browser loses that player's unlock |
| Payment confirmed when the player returns, no webhook | Less setup for a short build | A player who closes the tab before returning isn't unlocked until they come back |
| The server sets the price and checks the payer | The browser can't change the price or unlock someone else | Needs two small server functions |
| Moving page elements instead of a canvas | Real buttons for every answer, so tapping and screen readers work | Fewer visual effects than a game engine |

## Quality: what was checked, and what wasn't

Checked on every change, with real output:

- `npm run lint`, `npm run typecheck` and `npm run build` pass.
- The built website contains no secret keys (searched for Stripe and Supabase secret key patterns).
- The payment functions refuse calls without a sign-in (401) and refuse live Stripe keys.
- A freeze review by a separate reviewer session found no security blockers; its demo fixes were applied.
- The question generator was checked on 11,000 generated questions: always 4 different answers, the right one included.

**Not yet verified:**

- No automated test suite is in the repo yet; the question check above was a one-off script.
- Not yet played on a real iPhone or Android phone; tested in desktop browsers at phone and wide sizes.
- The music has not been heard on a real iPhone.
- A full Stripe test payment on the live site.
- Scores are worked out in the browser, so a determined person could post a fake score. Making scores cheat-proof is next.

## What's next

- Server-checked scores and leaderboard protection against spam
- Live leaderboard updates without refreshing (Supabase Realtime)
- More topics: addition, subtraction, mixed tables

## Run it yourself

You need Node.js 24, a free Supabase project and a Stripe account in test mode.

```bash
git clone https://github.com/fresfrida/playwhiz.git
cd playwhiz
npm ci
cp .env.example .env.local
npm run dev
```

Fill `.env.local` with your own values (names are in `.env.example`; never commit real keys). To set up the database, run `docs/sql/01-scores-profiles.sql` and then `docs/sql/02-grants.sql` once in the Supabase SQL editor, and turn on anonymous sign-in under Authentication. Hosting is described in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Credits

Built by fresfrida in one hackathon session with Claude Code. The bird, car and scenery pixel art and the PlayWhiz logo were provided by the author; the extra art and the music were made in code for this project.
