# 🏛️ THE HOUSE — Fest Casino Night

> **Play-Money Disclaimer:** *THE HOUSE operates strictly with virtual Fest Chips. No real cash, deposits, withdrawals, or real-world wagering are involved.*

A modular, play-money college festival casino platform built in vanilla HTML5, CSS3, and JavaScript (with optional Node.js/Express persistence), featuring **Jester.exe** (`♠️`) as the interactive mascot and full compliance with the **Syntax & Stakes 2.0 (8/8 Drops)** specification.

---

## 🎯 Core Platform Architecture (P0/P1)

* **Player Onboarding:** One-time username registration grants **1,000 Fest Chips** (`starter_grant`). Duplicate usernames and refresh exploits are blocked.
* **Live Casino Floor:** Tracks `Open`, `Full`, and `Coming Soon` states across three active tables (**Neon Color Wheel** `2x/10x`, **High-Low Express** `1.8x`, **Blackjack Lite** `2x/2.5x`) and one upcoming lounge (**High-Stakes Poker Lounge**).
* **Atomic Ledger & Bailout Protocol:** Every wager, payout, and bailout is logged deterministically. Balances `< 10 Chips` trigger a **Fest Bailout** (`+250 Chips`, max 2 uses, tagged `(bailout used)` on the leaderboard).
* **HOUSE PULSE & Podium:** Live event stream of real room activity paired with a deterministically sorted Top-3 podium and leaderboard.

---

## ⚡ Syntax & Stakes 2.0 — Drop Implementation Matrix

All 8 event drops are integrated around the platform mascot, **Jester.exe** (`♠️`), and the rival platform, **HouseEdge AI** (`🤖`).

| Drop | Feature & Points | Core Implementation & Acceptance Criteria |
| :--- | :--- | :--- |
| **1/8** | **The Commentator** (`20 pts`) | • **Mascot:** `Jester.exe` rendered with speech bubble.<br>• **Triggers (5+):** Button clicks, bottom scroll, form input, image hover, text copy (2+ unique lines/action, no consecutive repeats).<br>• **Rate Limit:** Max 1 comment per `2s`; auto-fades after `3s`.<br>• **Runaway CTA:** Primary action button dodges cursor `3` times (`mouseenter`) before yielding on attempt `4`; keyboard navigation (`Tab + Enter`) remains accessible. |
| **2/8** | **Mood Swings 3D** (`20 pts`) | • **3D Avatar:** CSS 3D (`perspective`, `rotateY`) transitions with animated state changes.<br>• **Moods:** `HAPPY` (default), `BORED` (`15s` idle timer), `MISSED YOU` (`visibilitychange` tab return), `ANNOYED` (chasing the Runaway Button), plus `SMUG`, `SCARED`, `NEUTRAL`, and `SAD` for subsequent drops.<br>• **Tone Sync:** Speech bubble copy dynamically shifts to match active mood. |
| **3/8** | **Hire or Fire** (`40 pts`) | • **Showdown:** Turn-based verbal battle between `Jester.exe` (Candidate) and `HouseEdge AI` (Interviewer) with typewriter questions (`6+` platform-specific rounds).<br>• **Mechanics:** `100` Confidence vs. `100` Patience; `10s` countdown timer per turn.<br>• **Choices:** Witty (`-25` Patience), Safe (`-10` Patience), Cringe/Timeout (`-20` Confidence).<br>• **Extras:** Randomized question/reply order, `3x` Witty Combo (double damage), `2x` Witty unlockable **Counter-Question** super move, Easy/Normal/Hard modes, `localStorage` W/L record, and **Employee of the Month** mascot badge on win. |
| **4/8** | **The Time Machine** (`30 pts`) | • **Era Switcher:** Toggles `body` classes (`era-1999`, `era-2010`, `era-2077`, `Now`) without altering underlying functionality.<br>• **1999:** Comic Sans/Times, tiled background, marquee banner, visitor counter (`#000042`), pixelated mascot.<br>• **2010:** Glossy gradients, drop shadows, Web 2.0 badges, shiny mascot.<br>• **2077:** Dark neon aesthetic, glowing borders, futuristic typography, cyborg/hologram mascot, and neon-styled Drop 3 interview arena. |
| **5/8** | **The Feedback Ledger** (`20 pts`) | • **Parser:** Decodes `rating;timestamp;photo;comment` records—converting Roman numerals (`I–V`) to stars, Unix timestamps to **IST**, Base64 URLs via `atob()`, and reversing the backwards review string.<br>• **Display:** Sorted newest-first with custom CSS average rating bar.<br>• **Mascot Sync:** Per-card mascot reaction; overall mood reflects average (`>=4` Happy, `3–3.9` Neutral, `<3` Sad). |
| **6/8** | **Hostile Takeover** (`30 pts`) | • **Trigger:** Fires `30–60s` post-load; CSS `@keyframes` shake, tilt, and drop `4+` UI elements over `~5s`.<br>• **Takeover:** `HouseEdge AI` hijacks theme/branding and traps `Jester.exe` (`SCARED` mood) in a digital cage with a whispered rescue hint.<br>• **Rescue:** Hidden trigger (secret click/keyword/key combo) reverses destruction animations (`animation-direction: reverse`), restores `Jester.exe` (`HAPPY`), and resumes normal operation. |
| **7/8** | **The Bouncer** (`10 pts`) | • **Security Gate:** Blocks initial platform access with a platform-themed riddle/quiz.<br>• **Lockout Logic:** `3+` unique rejection lines for wrong answers; `3` failed attempts trigger a `15s` `setInterval` countdown lockout; correct answer unlocks the floor. |
| **8/8** | **Roast My Form** (`10 pts`) | • **Validation:** Evaluates `4+` rules (empty, length bounds, email/phone format, numeric chip range, past date) with humorous, non-personal roasts + actionable fixes.<br>• **Mascot Sync:** Switches to `SMUG` 3D face while errors persist; reverts to `HAPPY` with a compliment on valid submission. |

---

## 🚀 Quick Start & Evaluation Guide

### Run Locally
```powershell
# Option A: Node.js + Express (Multi-tab persistence)
npm install; node server.js
# Open http://localhost:3000

# Option B: Zero-Install Browser Mode
# Open public/index.html directly in Chrome/Edge (uses localStorage adapter)
```

### Evaluator Verification Checklist
1. **Drop 7 (Bouncer):** Answer the entry riddle (test 3 wrong inputs to verify the `15s` lockout timer, then enter the valid answer).
2. **Drops 1 & 2 (Mascot & 3D Moods):** Hover/click/type/scroll/copy to trigger comments; attempt clicking the main CTA `4` times; wait `15s` idle (`BORED`) and switch tabs (`MISSED YOU`).
3. **Drop 8 (Roast Form):** Submit invalid inputs on registration/bet forms to trigger `SMUG` roasts and fixes, then submit valid data.
4. **Drop 5 (Feedback Ledger):** Inspect the decoded reviews (IST timestamps, Base64 avatars, reversed comment fixed, newest-first order, average rating bar).
5. **Drop 4 (Time Machine):** Cycle `1999` → `2010` → `2077` → `Now` via the era switcher.
6. **Drop 3 (Interview Showdown):** Launch the interview battle against `HouseEdge AI`, test the `10s` timer, combos, and win unlock.
7. **Drop 6 (Hostile Takeover):** Wait `30–60s` for the site breakdown and `HouseEdge AI` takeover, follow `Jester.exe`'s whispered hint, and trigger the reverse-animation rescue.
