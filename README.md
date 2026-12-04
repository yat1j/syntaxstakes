<div align="center">

# ♠️ THE HOUSE — Fest Casino Night

### Play-Money Interactive College Festival Casino (`Syntax & Stakes 2.0`)

<p>
  <img src="https://img.shields.io/badge/REACT-18.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 18.3" />
  <img src="https://img.shields.io/badge/TYPESCRIPT-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
  <img src="https://img.shields.io/badge/VITE-6.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6.4" />
  <img src="https://img.shields.io/badge/REACT_ROUTER-6.29-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 6.29" />
  <img src="https://img.shields.io/badge/LUCIDE-ICONS-F56565?style=for-the-badge&logo=lucide&logoColor=white" alt="Lucide Icons" />
  <img src="https://img.shields.io/badge/MODE-LOCAL_DEMO-7C3AED?style=for-the-badge" alt="Local Demo Mode" />
  <img src="https://img.shields.io/badge/LICENSE-MIT-65A30D?style=for-the-badge" alt="MIT License" />
</p>

<p>
  <a href="#-three-era-visual-system">Three Eras</a> •
  <a href="#-core-platform-features">Casino Floor &amp; Games</a> •
  <a href="#-drops-implementation-matrix">Drops 1–8</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-quick-start">Quick Start</a>
</p>

<p>
  <em>
    Enter THE HOUSE, pass Violet Jester’s velvet rope, travel seamlessly across 1999, 2010, and 2077 without losing a single virtual chip, spin The Crimson Wheel, outwit The Boss in Hire or Fire, and defend the floor against a Hostile Takeover.
  </em>
</p>

> **Virtual Chips Only:** *THE HOUSE runs strictly with non-monetary festival virtual chips in Local Demo Mode (`localStorage` / `sessionStorage`). Zero real money, deposits, payments, or cash-outs are involved.*

</div>

---

## 🎭 Meet the Cast

<div align="center">

| Violet Jester (`THE HOUSE`) | The Boss — King of Diamonds (`Rival`) |
| :---: | :---: |
| <img src="public/assets/characters/pomni-card.jpg" width="210" alt="Violet Jester Card" /> | <img src="public/assets/characters/boss-card.jpg" width="210" alt="The Boss Card" /> |
| **Role:** Floor Commentator, Door Bouncer, Candidate & VIP Critic<br/>**States:** `HAPPY` · `BORED` · `MISSED YOU` · `ANNOYED` · `CONFIDENT` · `NERVOUS` · `PANICKING` · `NEUTRAL` · `SAD` · `SCARED` · `SECURITY` · `SMUG` | **Role:** Interviewer (Drop 3) & Hostile Takeover Villain (Drop 6)<br/>**States:** `SMUG` · `IRRITATED` · `SWEATING` · `DEFEATED` |

</div>

---

## 🕰️ Three-Era Visual System (`1999 | 2010 | 2077 | NOW`)

Switch eras at any time from the persistent header selector (`src/components/EraSelector.tsx`). All **1999**, **2010**, and **2077 (`NOW`)** views share identical content order, spatial anchors, and state persistence—only the design tokens (`src/styles/tokens.css`), surfaces, typography accents, mascot variants, and hero video segment change:

| Era | Design Language | Hero Media (`public/videos/house-landing.mp4`) |
| :--- | :--- | :--- |
| **`1999`** | Early-browser Win95/98 beveled chrome, subtle CRT scanlines, pixel mascot art, `Visitor #000042` tag | Loops the **hands-opening** clip (`1.70s–3.60s`) inside a retro framed stage |
| **`2010`** | Glossy Web 2.0 violet & gold gradients, specular highlights, soft bokeh, `Web 2.0 BETA!` badge | Loops the **hands-opening** clip (`1.70s–3.60s`) inside a glossy violet/gold bezel |
| **`2077` / `NOW`** | Near-black obsidian, oxblood, antique gold, and cyber-hologram mascot portraits | Full-bleed **falling chips & cards** sequence (`5.10s–9.85s`) with left legibility vignette |

> Both `prefers-reduced-motion` and video load errors fall back cleanly to extracted poster frames (`public/assets/posters/hands-poster.jpg` & `future-poster.jpg`) without blocking clicks.

---

## 🎰 Core Platform Features

| Module | Route | What It Does |
| :--- | :--- | :--- |
| **Guest Entry & Ledger** | `/enter`, `/signup` | Validates display name + unique lowercase username (`3–20` chars). Grants `1,000` starter virtual chips **strictly once per username** (refresh/re-login never duplicates starter chips). Includes one-click **Quick Guest Demo** (`fest_guest`). |
| **Casino Floor** | `/casino` | Filterable table directory (`ALL`, `OPEN`, `FULL`, `CLOSED`) with capacity bars, bet limits, and inline rules drawers. Full and Closed tables block entry accurately. |
| **The Crimson Wheel** | `/games/roulette` | Playable single-zero European Roulette (`Red`, `Black`, `Odd`, `Even` at `1:1`), chip presets, balance/limit validation, spin lock preventing double payouts, and recent spin history. |
| **Velvet 21** | `/games/blackjack` | Playable 52-card Blackjack with `Hit`, `Stand`, soft/hard Ace calculation, dealer-draws-to-17, push ties, and `3:2` natural blackjack settlement. |
| **Coming Soon Lounges** | `/games/poker`, `/games/baccarat` | Truthful unavailable table screens for **The Velvet Hold’em Lounge** (`FULL 6/6`) and **Midnight Salon** (`CLOSED 0/6`). |
| **Leaderboard** | `/leaderboard` | Top-three podium and descending rankings derived from the single-source player ledger, with a toggle and clear labels for local **Demo Seed** rivals. |
| **HOUSE PULSE** | `/house-pulse` | Live in-app activity stream logging registrations, table joins, Roulette/Blackjack settlements, interview results, reservations, and Takeover events. |
| **Player Profile** | `/profile` | Confirmed virtual-chip balance, round/win stats, idempotent chip transaction history, Hire or Fire W/L record, and unlocked badges. |

---

## ⚡ Drops Implementation Matrix

| Drop | Name | Implementation Summary |
| :---: | :--- | :--- |
| **Drop 1** | **The Commentator & Runaway Button** | Floating Violet speech bubble reacts to **7 visitor actions** (click, scroll-to-bottom, typing, image hover, copy, double-click, window resize) with ≥3 lines/category, non-repeating cycling, `2s` cooldown, and `3s` auto-fade. Primary `ENTER THE HOUSE` CTA dodges mouse hover 3 times within safe hero bounds before surrendering (`"Fine. You win. Enter →"`), while keyboard (`Tab`/`Enter`/`Space`) and touch remain unblocked. |
| **Drop 2** | **Mood Swings: 3D Edition** | Distinct cropped portraits + animated mood badge transitions for `HAPPY` (default), `BORED` (15s idle), `MISSED YOU` (`visibilitychange` return after departure), and `ANNOYED` (Runaway Button chase). |
| **Drop 3** | **Hire or Fire** (`/hire-or-fire`) | Timed interview showdown: Violet vs. The Boss (`King of Diamonds`). `Confidence` & `Patience` start at `100`; `Easy`/`Normal` (`10s`) and `Hard` (`7s`) difficulties; 10 shuffled platform questions; typewriter question reveal before countdown starts; single guarded turn resolution (`witty` `-25` patience / 3× `COMBO!` `-50`, `safe` `-10` patience, `cringe` `-20` confidence, `timeout` `-15` confidence); once-per-game **Counter-Question** (`-35` patience, `+10` confidence, unlocked after 2 witty hits); persistent W/L/streak record; unlocks **Employee of the Month · CEO** badge. |
| **Drop 4** | **Specification Note** | *No standalone Drop 4 specification was present in the provided prompt briefs; no speculative Drop 4 feature was fabricated. The Three-Era Time Machine (`1999 \| 2010 \| 2077 \| NOW`) is implemented from the project visual specification.* |
| **Drop 5** | **The Feedback Ledger** (`/feedback`) | Parses 5 `rating;timestamp;photo;comment` records (`III, IV, V, II, V`): Roman numerals → stars, Unix seconds → `Asia/Kolkata` (`IST`) dates, Base64 photo URLs decoded at runtime via `atob()`, backwards comment reversed, sorted newest-first, custom `3.8 / 5` rating bar, per-card Violet notes, and `NEUTRAL` mood override. |
| **Drop 6** | **Hostile Takeover** | Fires once per session `30–60s` after passing the Bouncer (or immediately via `?takeover=1` / navbar **Trigger Takeover Demo**). Four UI zones shake/tilt over ~5s, The Boss enters (`"DON'T WORRY, WE FIXED IT"`) with caged `SCARED` Violet, and typing `HOUSE` (or using the touch rescue input) snaps everything back with zero chip or state loss. |
| **Drop 7** | **The Bouncer** | Site-wide route guard blocking app access until a shuffled 8-question platform riddle is solved. Wrong answers cycle through non-repeating rejection lines; 3 consecutive strikes trigger a refresh-safe `15s` lockout persisted via `lockedUntil` in `sessionStorage`. |
| **Drop 8** | **Roast My Form** (`/roast-form`) | VIP Table Reservation form using deterministic first-failed-rule validation (empty fields, alias `3–24` chars, email format, 10-digit phone, integer party size `1–8`, today/future date). Validation errors switch Violet to `SMUG` with both a friendly roast and practical fix; valid submission returns Violet to `HAPPY` with a compliment. |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
  Gate["Drop 7: BouncerGate (sessionStorage quiz & 15s lockout)"] -->|Unlocked| Shell["AppShell + Era Tokens (1999 / 2010 / 2077)"]
  Shell --> Ctx["HouseContext (Single State & Mood Priority Coordinator)"]
  Ctx --> Svc["houseService.ts (Local Demo Adapter + Idempotent Chip Ledger)"]
  Ctx --> Mascot["FloatingMascot / VioletAvatar (Priority: Takeover > Bouncer > Interview > Roast > Feedback > Ambient)"]
  Shell --> Routes["Dedicated Routes: /, /enter, /casino, /games/*, /leaderboard, /house-pulse, /hire-or-fire, /feedback, /roast-form, /profile"]
  Routes --> Engines["Pure Engines: rouletteEngine.ts, blackjackEngine.ts, roastFormRules.ts, feedbackData.ts"]
```

<details>
<summary><strong>📁 Full Repository Directory Tree</strong></summary>

```text
c:\syntaxstakes
├── .env.example                    # Optional VITE_API_BASE_URL placeholder
├── index.html                      # Editorial Google Fonts & root mount
├── package.json                    # Scripts & minimal dependencies
├── public/
│   ├── assets/
│   │   ├── characters/             # 22 cropped Violet Jester & The Boss portraits/cards
│   │   └── posters/                # hands-poster.jpg & future-poster.jpg
│   └── videos/
│       └── house-landing.mp4       # Supplied 1280x720 10.0s hero video
└── src/
    ├── App.tsx                     # Router & Bouncer / Takeover app shell
    ├── main.tsx                    # Entry point & global stylesheets
    ├── components/
    │   ├── BossAvatar.tsx          # King of Diamonds portrait & expression frame
    │   ├── BouncerGate.tsx         # Drop 7 door quiz & 15s lockout
    │   ├── EraHeroMedia.tsx        # Era-segmented <video> + reduced-motion fallback
    │   ├── EraSelector.tsx         # Persistent 1999 | 2010 | 2077 | NOW toggle
    │   ├── FloatingMascot.tsx      # Drop 1/2 floating commentator & speech bubble
    │   ├── HousePulseFeed.tsx      # Reusable floor activity feed
    │   ├── Navbar.tsx              # Navigation, wallet, era toggle & takeover demo trigger
    │   ├── RunawayEnterButton.tsx  # Drop 1 3-escape CTA (mouse-only)
    │   ├── TableCard.tsx           # Table status, occupancy bar & rules drawer
    │   ├── TakeoverOverlay.tsx     # Drop 6 Boss incursion & HOUSE rescue dialog
    │   ├── ToastContainer.tsx      # Global toast notifications
    │   └── VioletAvatar.tsx        # Canonical Violet Jester with state overlays & CEO badge
    ├── context/
    │   └── HouseContext.tsx        # Shared state, Drop 1/2 listeners, Drop 6/7 lifecycles
    ├── data/
    │   ├── bouncerData.ts          # 8 door riddles & rejection lines
    │   ├── feedbackData.ts         # Drop 5 raw dataset & Roman/IST/Base64/reverse parsers
    │   ├── interviewData.ts        # Drop 3 rules, difficulties & 10 platform questions
    │   ├── mascotConfig.ts         # Asset mapping & Drop 1/2 dialogue pools
    │   ├── roastFormRules.ts       # Drop 8 deterministic first-failed-rule validator
    │   └── tables.ts               # Casino floor table definitions
    ├── engines/
    │   ├── blackjackEngine.ts      # 52-card deck, hand evaluation & 3:2 settlement
    │   └── rouletteEngine.ts       # Single-zero pockets, validation & 1:1 payout
    ├── pages/
    │   ├── BlackjackPage.tsx
    │   ├── CasinoFloorPage.tsx
    │   ├── ComingSoonGamePage.tsx
    │   ├── EnterPage.tsx
    │   ├── FeedbackLedgerPage.tsx
    │   ├── HireOrFirePage.tsx
    │   ├── HousePulsePage.tsx
    │   ├── LandingPage.tsx
    │   ├── LeaderboardPage.tsx
    │   ├── ProfilePage.tsx
    │   ├── RoastFormPage.tsx
    │   └── RoulettePage.tsx
    ├── services/
    │   └── houseService.ts         # Local Demo persistence & idempotent chip ledger
    ├── styles/
    │   ├── global.css              # Era-adaptive layout, buttons, cards & takeover CSS
    │   └── tokens.css              # 1999 / 2010 / 2077 CSS custom properties
    └── types/
        └── domain.ts               # TypeScript domain contracts
```

</details>

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** `18+` (tested on `v24.15.0`)
- **npm** `9+`

### Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite development server
npm run dev

# 3. Type-check and create production build
npm run build

# 4. Preview the production build
npm run preview
```

### Environment Variables

Copy `.env.example` if connecting a future backend API:

```env
VITE_API_BASE_URL=
```

When `VITE_API_BASE_URL` is unset, the platform runs in **Local Demo Mode** using browser `localStorage` and `sessionStorage`.

---

## ✅ Evaluator Walkthrough

1. **Drop 7 — The Bouncer:** Answer wrongly 3 times to trigger the refresh-safe `15s` lockout countdown, then answer correctly to unlock the floor.
2. **Three Eras & Drops 1–2:** Switch `1999 | 2010 | 2077 | NOW` in the top bar; hover `ENTER THE HOUSE` 4 times to trigger the 3 escapes + `ANNOYED` surrender; wait 15s for `BORED`; switch browser tabs and return for `MISSED YOU`.
3. **Onboarding & Casino Loop:** Register at `/enter` (`1,000` virtual chips granted once), spin `/games/roulette` or play `/games/blackjack`, then verify `/leaderboard`, `/profile`, and `/house-pulse` stay synchronized.
4. **Drop 3 — Hire or Fire:** Play `/hire-or-fire` against The Boss, land the `3×` Witty Combo + `Counter-Question`, and win to unlock Violet’s `CEO` badge.
5. **Drop 5 — Feedback Ledger:** Open `/feedback` to verify Roman-numeral stars, `IST` timestamps, `atob()` avatars, backwards comment restoration, `3.8 / 5` mean, and `NEUTRAL` mood.
6. **Drop 8 — Roast My Form:** Submit invalid fields on `/roast-form` to trigger `SMUG` roasts + practical fixes, then submit valid data for a compliment and `HAPPY` mood.
7. **Drop 6 — Hostile Takeover:** Wait 30–60s after entry, visit `/?takeover=1`, or click **Trigger Takeover Demo** in the header, then type `HOUSE` to restore the casino intact.

---

<div align="center">

**Built for Syntax & Stakes 2.0** · MIT License · Play-Money Virtual Chips Only

</div>
