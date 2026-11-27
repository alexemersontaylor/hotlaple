# HotLaple

A new F1-style circuit every day. One lap, same track for everyone, global rankings.

- `worker.js`: the whole site. A Cloudflare Worker that serves the game page and its API (leaderboard, track approvals, saved laps for the daily replay). It's built from `game.html`.
- `wrangler.toml`: the Worker's settings, including the link to the D1 database `hotlaple`.
- `schema.sql`: the database tables (already created).
- `game.html`: the game page source.

Cloudflare deploys `worker.js` automatically whenever this repository changes. The one setting kept outside the repo is the secret `ADMIN_KEY` (Worker → Settings → Variables and Secrets).

Owner tools: add `#admin` to the end of the site address.
