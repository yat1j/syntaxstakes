# THE HOUSE — Fest Casino Night (`Syntax & Stakes 2.0`)

> **Play-Money Notice:** *THE HOUSE operates strictly with virtual festival chips in Local Demo Mode (`localStorage` / `sessionStorage`). No real-world currency, deposits, payments, or withdrawals exist anywhere in this application.*

**THE HOUSE** is an art-directed, interactive college-festival casino web application built with **React 18**, **TypeScript**, and **Vite 6**. Guided by **Violet Jester** and challenged by **The Boss (King of Diamonds)**, visitors pass a door check, switch seamlessly across **three visual eras (`1999 | 2010 | 2077 | NOW`)** without losing layout geometry or session state, play virtual-chip casino games, climb a single-source-of-truth leaderboard, and experience all implemented festival drops.

---

## Table of Contents

- [Architecture & Tech Stack](#architecture--tech-stack)
- [Three-Era Visual System](#three-era-visual-system)
- [Core Casino Workflow](#core-casino-workflow)
- [Drops Implementation Matrix](#drops-implementation-matrix)
- [Routes & Screens](#routes--screens)
- [Project Structure](#project-structure)
- [Local Setup & Commands](#local-setup--commands)
- [Environment & Persistence](#environment--persistence)
- [Evaluator Walkthrough](#evaluator-walkthrough)

---

## Architecture & Tech Stack

- **Frontend:** React `18.3`, TypeScript `5.7`, React Router `6.29`, Lucide React icons
- **Build & Tooling:** Vite `6.4` (`tsc -b && vite build`)
- **State & Service Layer:**
  - `src/context/HouseContext.tsx` coordinates era tokens, player session & ledger, mascot mood priority, ambient commentary rate-limiting, Drop 7 Bouncer state, and Drop 6 Hostile Takeover lifecycle.
  - `src/services/houseService.ts` encapsulates profile registration, one-time starter chip grants, idempotent transaction history, leaderboard sorting, House Pulse events, and Hire or Fire records behind a replaceable service boundary.
  - Pure game & validation logic is isolated from React components in `src/engines/` and `src/data/`.

### Mascot State Priority Model

All drops share one canonical **Violet Jester** component (`src/components/VioletAvatar.tsx`) driven by a deterministic priority stack so features never overwrite each other:

1. **Hostile Takeover (`Drop 6`):** `SCARED` while breaking/taken over; `HAPPY` on rescue restoration.
2. **Bouncer Door Gate (`Drop 7`):** `SECURITY` until the visitor passes the door riddle.
3. **Hire or Fire (`Drop 3`):** `CONFIDENT` (70–100), `NERVOUS` (35–69), `PANICKING` (1–34) while active on `/hire-or-fire`.
4. **Roast My Form (`Drop 8`):** `SMUG` while validation errors are present on `/roast-form`.
5. **Feedback Ledger (`Drop 5`):** Rating-average mood (`HAPPY` ≥ 4.0, `NEUTRAL` 3.0–3.99, `SAD` < 3.0) while viewing `/feedback`.
6. **Ambient Baseline (`Drop 2`):** `HAPPY` (default), `BORED` (15s idle), `MISSED YOU` (returning via `visibilitychange`), `ANNOYED` (Runaway Button chase).

Mandatory story/game/validation speech uses a dedicated channel so Drop 1's ambient 2-second cooldown never drops critical feedback.

---

## Three-Era Visual System

The landing experience and shared UI shell evolve across three eras using CSS custom properties (`[data-era='1999']`, `[data-era='2010']`, `[data-era='2077']` in `src/styles/tokens.css`) while preserving identical DOM order, spatial anchors, and application state:

| Selector | Aesthetic | Hero Video Segment (`public/videos/house-landing.mp4`) |
| :--- | :--- | :--- |
| **`1999`** | Early-browser beveled controls, CRT scanlines, pixel mascot variant, `Visitor #000042` badge | Hands-opening sequence (`1.70s–3.60s`) inside a retro ridge-bordered frame |
| **`2010`** | Glossy Web 2.0 violet & gold gradients, soft specular highlights, `Web 2.0 BETA!` badge | Hands-opening sequence (`1.70s–3.60s`) inside a glossy violet/gold bezel |
| **`2077` / `NOW`** | Cinematic obsidian/oxblood/violet dark editorial UI with cyber mascot variants | Falling chips & cards sequence (`5.10s–9.85s`) as full-bleed hero backdrop |

Both `prefers-reduced-motion` and video load failures fall back cleanly to extracted poster frames (`public/assets/posters/hands-poster.jpg` and `future-poster.jpg`) without blocking clicks.

---

## Core Casino Workflow

- **Registration & Starter Grant (`/enter`):** Validates display name and lowercase alphanumeric/underscore username (`3–20` chars). Grants `1,000` virtual chips **strictly once per username** via a claimed-username registry; refreshing or signing back in restores confirmed balance without re-granting starter chips. Includes a one-click **Quick Guest Demo** (`fest_guest`) and sign-out action.
- **Casino Floor (`/casino`):** Displays table status (`OPEN`, `FULL`, `CLOSED`), occupancy bars, bet limits, and inline rules drawers:
  - **The Crimson Wheel** (Roulette — `OPEN`, `5/8`, playable)
  - **Velvet 21** (Blackjack — `OPEN`, `4/7`, playable)
  - **The Velvet Hold’em Lounge** (Poker — `FULL`, `6/6`, Coming Soon)
  - **Midnight Salon** (Baccarat — `CLOSED`, `0/6`, opens later)
- **The Crimson Wheel (`/games/roulette`):** Single-zero European wheel supporting `RED`, `BLACK`, `ODD`, and `EVEN` 1:1 wagers with chip presets, balance/range validation, spin lock against double submissions, animated wheel rotation, and recent spin chips.
- **Velvet 21 (`/games/blackjack`):** Full 52-card shuffled deck supporting `Hit`, `Stand`, soft/hard Ace evaluation, dealer-draws-to-17, push ties, and 3:2 natural blackjack payouts.
- **Leaderboard (`/leaderboard`) & House Pulse (`/house-pulse`):** Both derive from the shared player/ledger service. Seeded demo rival players and seeded atmosphere events are explicitly labeled (`Demo Seed` / `Local Demo Mode`).

---

## Drops Implementation Matrix

| Drop | Feature | Key Implemented Mechanics |
| :--- | :--- | :--- |
| **Drop 1** | **The Commentator & Runaway Button** | Floating Violet speech bubble reacting to 7 visitor events (click, bottom scroll, typing, image hover, copy, double-click, resize) with ≥3 lines/category, non-repeating cycle, 2s cooldown, and 3s fade. Primary `ENTER THE HOUSE` CTA dodges mouse hover 3 times inside safe hero bounds before surrendering (`"Fine. You win. Enter →"`); keyboard (`Tab`/`Enter`/`Space`) and touch remain unblocked. |
| **Drop 2** | **Mood Swings: 3D Edition** | Distinct cropped portrait assets + animated mood badge transitions for `HAPPY`, `BORED` (15s inactivity), `MISSED YOU` (`visibilitychange` after tab departure), and `ANNOYED` (post-Runaway chase). |
| **Drop 3** | **Hire or Fire** | Timed interview battle: Violet Jester vs. The Boss (`King of Diamonds`). `Confidence` & `Patience` start at `100`; `Easy`/`Normal` (10s) and `Hard` (7s) difficulties; typewriter prompt finishes before countdown begins; single guarded turn resolution (`witty` -25 patience / 3× `COMBO!` -50, `safe` -10 patience, `cringe` -20 confidence, `timeout` -15 confidence); once-per-game **Counter-Question** (-35 patience, +10 confidence, unlocked at 2 witty hits); persistent W/L/streak record; unlocks **Employee of the Month · CEO** badge on win. |
| **Drop 4** | **Status Note** | No standalone Drop 4 organizer specification was supplied in the active prompt materials (no speculative Drop 4 feature was fabricated; the Three-Era Time Machine system is implemented as specified in the project visual brief). |
| **Drop 5** | **The Feedback Ledger** | Parses 5 `rating;timestamp;photo;comment` records (`III, IV, V, II, V`): Roman numerals → stars, Unix seconds → `Asia/Kolkata` (`IST`) dates, Base64 photo URLs decoded at runtime via `atob()`, reversed review text restored, sorted newest-first, custom `3.8 / 5` rating bar, per-card Violet notes, and `NEUTRAL` mood override. |
| **Drop 6** | **Hostile Takeover** | Triggers once per session `30–60s` after clearing the Bouncer gate (or immediately via `?takeover=1` / navbar `Trigger Takeover Demo`). Shakes/tilts 4 UI zones over ~5s, presents The Boss (`"DON'T WORRY, WE FIXED IT"`) with caged `SCARED` Violet, and restores all layout/state cleanly with zero data loss upon typing `HOUSE` (plus touch-accessible rescue input). |
| **Drop 7** | **The Bouncer** | Site-wide route guard blocking app access until a shuffled 8-question platform riddle is answered correctly. Tracks consecutive strikes in `sessionStorage` with 3+ non-repeating rejection lines; 3 strikes trigger a refresh-safe `15s` countdown (`lockedUntil` timestamp). |
| **Drop 8** | **Roast My Form** | VIP Table Reservation form (`/roast-form`) with deterministic first-failed-rule validation across required fields, alias length (`3–24`), email format, 10-digit phone format, party size (`1–8` integer), and future/today session date. Errors switch Violet to `SMUG` with both a friendly roast and practical fix; valid submission returns Violet to `HAPPY` with a compliment and demo confirmation. |

---

## Routes & Screens

| Route | Screen | Description |
| :--- | :--- | :--- |
| `/` | `LandingPage` | Three-era video hero, Runaway CTA, featured tables, standings preview, House Pulse teaser, special attractions, and rules footer |
| `/enter`, `/signup` | `EnterPage` | Player registration, one-time `1,000` starter chip grant, and Quick Guest Demo |
| `/casino` | `CasinoFloorPage` | Filterable table floor (`ALL` / `OPEN` / `FULL` / `CLOSED`) with rules drawers |
| `/games/roulette` | `RoulettePage` | Playable single-zero European Roulette |
| `/games/blackjack` | `BlackjackPage` | Playable Blackjack (`Hit`, `Stand`, 3:2 natural) |
| `/games/poker`, `/games/baccarat` | `ComingSoonGamePage` | Truthful unavailable/coming-soon room rules |
| `/leaderboard` | `LeaderboardPage` | Top-three podium, full sorted standings, and Demo Rivals toggle |
| `/house-pulse` | `HousePulsePage` | Full floor activity event ledger |
| `/hire-or-fire` | `HireOrFirePage` | Drop 3 interview showdown against The Boss |
| `/feedback` | `FeedbackLedgerPage` | Drop 5 decoded guest reviews & aggregate mood meter |
| `/roast-form` | `RoastFormPage` | Drop 8 VIP reservation form with `SMUG` roasts & fixes |
| `/profile` | `ProfilePage` | Player balance, stats, unlocked badges, and chip transaction ledger |

---

## Project Structure

```text
public/
  assets/
    characters/          # 22 cropped Violet Jester & The Boss expression portraits & cards
    posters/             # Extracted video fallback frames (hands-poster.jpg, future-poster.jpg)
  videos/
    house-landing.mp4    # Supplied 10.0s hero video (hands-opening + falling chips)
src/
  components/            # Navbar, EraSelector, EraHeroMedia, RunawayEnterButton, BouncerGate,
                         # TakeoverOverlay, FloatingMascot, VioletAvatar, BossAvatar, TableCard,
                         # HousePulseFeed, ToastContainer
  context/               # HouseContext (shared state, mood priority, Drop 1/2/6/7 orchestration)
  data/                  # tables, mascotConfig, interviewData, feedbackData, bouncerData, roastFormRules
  engines/               # Pure game logic (rouletteEngine.ts, blackjackEngine.ts)
  pages/                 # Route views for every dashboard and drop
  services/              # houseService.ts (Local Demo Mode persistence & idempotent ledger)
  styles/                # tokens.css (1999 / 2010 / 2077 theme tokens) & global.css
  types/                 # Shared TypeScript domain interfaces (domain.ts)
```

---

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Type-check and build production bundle
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Environment & Persistence

- See `.env.example` (`VITE_API_BASE_URL=`).
- When `VITE_API_BASE_URL` is unset, THE HOUSE runs in **Local Demo Mode** using `localStorage` (profiles, claimed starter usernames, chip ledger, interview record, selected era) and `sessionStorage` (Bouncer access/lockout state and per-session takeover flag).

---

## Evaluator Walkthrough

1. **Bouncer Gate (Drop 7):** Submit wrong answers to observe non-repeating rejections and the refresh-safe `15s` lockout after 3 strikes, then answer correctly to enter.
2. **Three Eras & Drop 1/2:** Toggle `1999 | 2010 | 2077 | NOW` in the header, hover `ENTER THE HOUSE` 4 times to test the Runaway Button and `ANNOYED` mood, idle for 15s for `BORED`, or switch tabs and return for `MISSED YOU`.
3. **Register & Play:** Sign up at `/enter` (`1,000` chips granted once), spin `/games/roulette` or play `/games/blackjack`, then verify `/leaderboard`, `/profile`, and `/house-pulse` reflect the exact same confirmed balance.
4. **Hire or Fire (Drop 3):** Visit `/hire-or-fire`, select difficulty, trigger the `3×` Witty Combo and `Counter-Question`, and win to unlock the `CEO` badge on Violet.
5. **Feedback Ledger (Drop 5):** Visit `/feedback` to verify Roman-numeral stars, `IST` dates, `atob()` photos, reversed comment recovery, `3.8 / 5` mean, and `NEUTRAL` mood.
6. **Roast My Form (Drop 8):** Visit `/roast-form`, submit empty/invalid inputs to trigger `SMUG` roasts + fixes, then submit valid data for a compliment and `HAPPY` state.
7. **Hostile Takeover (Drop 6):** Wait 30–60s post-entry, open `/?takeover=1`, or click **Trigger Takeover Demo** in the top bar; type `HOUSE` to restore the interface cleanly.
