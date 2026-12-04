# THE HOUSE — Fest Casino Night (`Syntax & Stakes 2.0`)

> **Virtual Chips Only:** *THE HOUSE operates strictly with play-money virtual chips in Local Demo Mode. No real cash, deposits, withdrawals, or real-world wagering are involved.*

An art-directed, play-money college festival casino platform built with **React, Vite, and TypeScript**, featuring **Violet Jester** and **The Boss (King of Diamonds)** across **Three Visual Eras (`1999 | 2010 | 2077 | NOW`)** and Drops 1–8.

---

## Routes & Features

- `/` — Three-era landing page with `public/videos/house-landing.mp4` (`1.70s–3.60s` hands-opening loop for `1999`/`2010`; `5.10s–9.85s` falling-chips backdrop for `2077`) and the Runaway Button CTA.
- `/enter` (`/signup`) — Player registration (`displayName`, `username`) with one-time `1,000` starter virtual-chip grant and guest demo entry.
- `/casino` — Casino floor showing `OPEN`, `FULL`, and `CLOSED` tables with capacity meters and rules drawers.
- `/games/roulette` — Playable European single-zero Roulette (Red/Black, Odd/Even, 1:1 payouts, spin lock, history).
- `/games/blackjack` — Playable Blackjack (Hit/Stand, dealer stands on 17, push ties, 3:2 natural blackjack).
- `/games/poker`, `/games/baccarat` — Truthful Coming Soon / Unavailable table rooms.
- `/leaderboard` — Top-three podium and descending chip rankings synced with the shared ledger.
- `/house-pulse` — Local activity ledger with explicit `DEMO SEED` vs live session event labeling.
- `/hire-or-fire` — Drop 3 timed interview showdown (Violet Jester vs. The Boss) with combos, Counter-Question, Easy/Normal/Hard modes, and persistent W/L record.
- `/feedback` — Drop 5 Feedback Ledger parsing Roman numerals (`III, IV, V, II, V`), IST dates, Base64 `atob()` photos, backwards comment reversal, `3.8/5` mean, and `NEUTRAL` mood.
- `/roast-form` — Drop 8 VIP Table Reservation form with deterministic first-failed-rule roast + fix validation and `SMUG` → `HAPPY` mascot transitions.
- `/profile` — Player stats, chip transaction history, and unlocked badges (`Employee of the Month · CEO of The House`).
- Site-wide **Drop 7 Bouncer Gate** (`sessionStorage` quiz & 15s lockout) and **Drop 6 Hostile Takeover** (`30–60s` trigger or `?takeover=1`, rescued by typing `HOUSE`).

---

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Optional environment placeholder: see `.env.example` (`VITE_API_BASE_URL=`). When unset, the app runs in clearly labeled Local Demo Mode using `localStorage` and `sessionStorage`.
