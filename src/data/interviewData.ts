import { BossExpression, Difficulty, EraId, InterviewQuestion, ReplyType } from '../types/domain';

export const RIVAL_BRAND = {
  name: 'KING OF DIAMONDS',
  alias: 'The Boss',
  title: 'Hostile Chairman · Project Diamonds',
  tagline: 'Black Pinstripes · Red Diamonds · Zero Mercy',
};

export function getBossAsset(expression: BossExpression, era: EraId): string {
  const cyber = era === '2077';
  switch (expression) {
    case 'SMUG':
      return cyber ? '/assets/characters/boss-cyber-smug.jpg' : '/assets/characters/boss-smug.jpg';
    case 'IRRITATED':
      return cyber
        ? '/assets/characters/boss-cyber-irritated.jpg'
        : '/assets/characters/boss-irritated.jpg';
    case 'SWEATING':
      return cyber
        ? '/assets/characters/boss-cyber-sweating.jpg'
        : '/assets/characters/boss-sweating.jpg';
    case 'DEFEATED':
      return cyber
        ? '/assets/characters/boss-cyber-defeated.jpg'
        : '/assets/characters/boss-defeated.jpg';
  }
}

export const INTERVIEW_RULES = {
  initialConfidence: 100,
  initialPatience: 100,
  effects: {
    wittyPatienceDamage: 25,
    wittyComboPatienceDamage: 50,
    safePatienceDamage: 10,
    cringeConfidenceDamage: 20,
    timeoutConfidenceDamage: 15,
    counterQuestionPatienceDamage: 35,
    counterQuestionConfidenceHeal: 10,
    counterQuestionUnlockWittyCount: 2,
    comboStreakThreshold: 3,
  } as const,
};

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  { label: string; seconds: number; description: string }
> = {
  easy: {
    label: 'Easy',
    seconds: 10,
    description: '10s answer window · Gentler grilling from The Boss.',
  },
  normal: {
    label: 'Normal',
    seconds: 10,
    description: '10s answer window · Standard King of Diamonds pressure.',
  },
  hard: {
    label: 'Hard',
    seconds: 7,
    description: '7s answer window · Ruthless high-stakes interrogation.',
  },
};

export const TIMEOUT_REACTIONS = [
  'Silence? In Project Diamonds, hesitation costs you the seat.',
  'Clock ran out, Jester. Did your nerve glitch out?',
  'Too slow. Even a tarnished brass roulette wheel moves faster than you.',
];

export const REPLY_LABELS: Record<ReplyType, string> = {
  witty: 'Witty',
  safe: 'Safe',
  cringe: 'Cringe',
};

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'q-chips',
    topic: 'Virtual Chips & Refresh Integrity',
    prompts: {
      easy: 'Tell me, Violet: if a player refreshes THE HOUSE, do they sneak another 1,000 starter chips?',
      normal: 'Amateurs farm starter bonuses with F5. How does THE HOUSE prevent infinite refresh-chip laundering?',
      hard: 'Explain your starter-chip issuance right now—and spare me naive browser-trust excuses.',
    },
    replies: [
      {
        id: 'q-chips-witty',
        type: 'witty',
        text: 'One starter grant per username, locked in our ledger. Refreshing polishes the felt—never the wallet.',
        bossReaction: 'Tch. Annoyingly disciplined for a jester.',
      },
      {
        id: 'q-chips-safe',
        type: 'safe',
        text: 'We record claimed usernames in the player service so starter chips are awarded strictly once.',
        bossReaction: 'Adequate, if terribly dry. Keep talking.',
      },
      {
        id: 'q-chips-cringe',
        type: 'cringe',
        text: 'Wait… you can’t refresh for free chips? Let me check if I hardcoded +1000 in `useEffect`…',
        bossReaction: 'Good grief. Accounting by wishful thinking. Pathetic.',
      },
    ],
    counterExchange: {
      candidateLine: 'Tell me, Boss—how many guests lost their shirts to your “VIP membership” pop-ups?',
      bossReaction: 'Ahem! Those were *executive loyalty fees*, you cheeky jester!',
    },
  },
  {
    id: 'q-tables',
    topic: 'Table Capacity & Status',
    prompts: {
      easy: 'What happens when a guest clicks on a table marked FULL or CLOSED at THE HOUSE?',
      normal: 'My clubs let whales barge into full rooms. Why does THE HOUSE stubbornly lock FULL and CLOSED tables?',
      hard: 'Capacity 6/6. Status FULL. What stops an impatient user from forcing into your Poker Lounge?',
    },
    replies: [
      {
        id: 'q-tables-witty',
        type: 'witty',
        text: 'Velvet ropes mean velvet ropes. Full stays watch-only; Closed keeps the brass latches shut.',
        bossReaction: 'Hmph. You actually enforce your own table rules. Unsettling.',
      },
      {
        id: 'q-tables-safe',
        type: 'safe',
        text: 'Join controls derive directly from table status and occupancy, disabling entry for FULL and CLOSED tables.',
        bossReaction: 'Sensible logic, though lacking theatrics.',
      },
      {
        id: 'q-tables-cringe',
        type: 'cringe',
        text: 'We let them join anyway and pop up `window.alert("Oops!")` so they feel included!',
        bossReaction: 'A browser alert?! Are we running a casino in 1998?!',
      },
    ],
    counterExchange: {
      candidateLine: 'Does Project Diamonds even know the difference between an OPEN seat and an empty promise?',
      bossReaction: 'How dare you cite our Q3 floor audit?!',
    },
  },
  {
    id: 'q-roulette',
    topic: 'Roulette Settlement & Rules',
    prompts: {
      easy: 'Suppose a player double-clicks Spin on The Crimson Wheel. What happens to their balance?',
      normal: 'Double-submissions ruin sloppy casino apps. How does THE HOUSE settle Red/Black and Odd/Even cleanly?',
      hard: 'Prove your single-zero spin settlement prevents negative balances and duplicate payouts.',
    },
    replies: [
      {
        id: 'q-roulette-witty',
        type: 'witty',
        text: 'One wager locked, one spin settled, zero duplicate payouts—even if you mash Spin like a panicked intern.',
        bossReaction: 'Pointed. Almost like you read my QA nightmares.',
      },
      {
        id: 'q-roulette-safe',
        type: 'safe',
        text: 'Wagers validate against current chips, controls lock during the spin, and a single guarded ledger settles it.',
        bossReaction: 'Passable. At least your arithmetic holds.',
      },
      {
        id: 'q-roulette-cringe',
        type: 'cringe',
        text: 'If chips drop below zero we just call it “fest debt” and hide the minus sign!',
        bossReaction: '“Fest debt”? My diamond cane just lost its luster.',
      },
    ],
    counterExchange: {
      candidateLine: 'At least our wheel doesn’t rig zero pockets whenever your suit tailor raises prices.',
      bossReaction: 'My pinstripes are *bespoke*, thank you very much!',
    },
  },
  {
    id: 'q-leaderboard',
    topic: 'Leaderboard Consistency',
    prompts: {
      easy: 'When a player wins a hand at THE HOUSE, how soon does the Leaderboard show their new chips?',
      normal: 'Rival boards suffer stale caches. Does your Leaderboard match the player’s confirmed balance?',
      hard: 'Navbar says 1,250 chips. Leaderboard says 1,000. How does THE HOUSE prevent that humiliation?',
    },
    replies: [
      {
        id: 'q-leaderboard-witty',
        type: 'witty',
        text: 'One shared chip ledger. Win at the felt, climb the podium—no smoke, no stale scoreboard.',
        bossReaction: 'Sharp answer. Don’t tell my engineers you said that.',
      },
      {
        id: 'q-leaderboard-safe',
        type: 'safe',
        text: 'The leaderboard reads from the same shared player service and re-sorts descending after every settlement.',
        bossReaction: 'Correct. Boringly competent.',
      },
      {
        id: 'q-leaderboard-cringe',
        type: 'cringe',
        text: 'We pin the current user at Rank #1 automatically so nobody gets sad!',
        bossReaction: 'Participation trophies in a casino? Ridiculous.',
      },
    ],
    counterExchange: {
      candidateLine: 'Funny—your top three VIPs look suspiciously like hardcoded placeholders from last year.',
      bossReaction: 'They are *legacy dignitaries*! Wipe that grin off!',
    },
  },
  {
    id: 'q-eras',
    topic: 'Three-Era Continuity',
    prompts: {
      easy: 'Why can visitors switch THE HOUSE between 1999, 2010, and 2077 without losing their chips?',
      normal: 'Three visual eras usually break state or jump layouts. How do 1999, 2010, and 2077 stay coherent?',
      hard: 'Switch from 1999 to 2077 mid-session. Prove your geometry and player balance survive intact.',
    },
    replies: [
      {
        id: 'q-eras-witty',
        type: 'witty',
        text: 'Same floorplan, three tailored coats—from Netscape bevels to cyber neon—while your chips never flinch.',
        bossReaction: 'Infuriatingly cohesive. Even my pinstripes look dated next to that.',
      },
      {
        id: 'q-eras-safe',
        type: 'safe',
        text: 'Era styling swaps CSS tokens and hero video segments in place while keeping shared routes and player state untouched.',
        bossReaction: 'Clean separation of presentation and state. Noted.',
      },
      {
        id: 'q-eras-cringe',
        type: 'cringe',
        text: 'Oh, switching eras opens three completely different websites and wipes localStorage!',
        bossReaction: 'Three disconnected sites?! That’s malpractice!',
      },
    ],
    counterExchange: {
      candidateLine: 'Meanwhile The Boss still thinks “Web 2.0” means putting a drop-shadow on a takeover banner.',
      bossReaction: 'Drop-shadows command *authority*, Jester!',
    },
  },
  {
    id: 'q-honesty',
    topic: 'House Pulse & Demo Transparency',
    prompts: {
      easy: 'In local demo mode, how does HOUSE PULSE treat simulated floor events?',
      normal: 'Hackathon teams love fake “10,000 ONLINE” banners. How does HOUSE PULSE stay lively yet honest?',
      hard: 'Without a live WebSocket server, are your House Pulse entries lying to the judges?',
    },
    replies: [
      {
        id: 'q-honesty-witty',
        type: 'witty',
        text: 'Player actions emit real local events, and seeded chatter wears a crisp Demo badge. Honesty beats fake hype.',
        bossReaction: 'Integrity… in a casino? You’re dangerously persuasive.',
      },
      {
        id: 'q-honesty-safe',
        type: 'safe',
        text: 'Actual rounds and joins push real local events while seeded background items are explicitly labeled Local Demo.',
        bossReaction: 'Transparent. Judges respect clarity.',
      },
      {
        id: 'q-honesty-cringe',
        type: 'cringe',
        text: 'We just `Math.random()` 9,999 fake players every second and call it WebSockets!',
        bossReaction: 'Shameless smoke and mirrors. Next!',
      },
    ],
    counterExchange: {
      candidateLine: 'At least we label demo mode instead of calling a hardcoded list “live global liquidity.”',
      bossReaction: 'That buzzword cost my marketing team forty grand! Silence!',
    },
  },
  {
    id: 'q-runaway',
    topic: 'Runaway Button & Accessibility',
    prompts: {
      easy: 'Why does your “ENTER THE HOUSE” button dodge the mouse three times—and when does it surrender?',
      normal: 'Playful stunts often trap keyboard and mobile guests. How does your Runaway Button behave cleanly?',
      hard: 'Defend a fleeing hero CTA without breaking Tab navigation or touch devices.',
    },
    replies: [
      {
        id: 'q-runaway-witty',
        type: 'witty',
        text: 'Three polite mouse feints for comedy, then “Fine. You win.”—while Tab and touch walk straight through.',
        bossReaction: 'Mischief with manners. Truly irritatingly polished.',
      },
      {
        id: 'q-runaway-safe',
        type: 'safe',
        text: 'Escapes trigger only on mouse pointer hover within safe hero bounds, cap at three, and never block keyboard focus.',
        bossReaction: 'Reasonable boundaries. Acceptable.',
      },
      {
        id: 'q-runaway-cringe',
        type: 'cringe',
        text: 'It runs off the screen forever and disables Tab so nobody ever plays!',
        bossReaction: 'Zero conversion rate! Brilliant self-destruction.',
      },
    ],
    counterExchange: {
      candidateLine: 'At least our button stops running after three dodges—unlike your “Opt Out” button.',
      bossReaction: 'Excuse me?! That button is merely… tactically agile!',
    },
  },
  {
    id: 'q-takeover',
    topic: 'Resilience & Surprise Drops',
    prompts: {
      easy: 'When eight surprise drops land during the hackathon, how does THE HOUSE absorb them safely?',
      normal: 'Most teams shatter Drop 1 when Drop 6 or 8 arrives. How do you keep old guarantees alive?',
      hard: 'Even when I hijack your UI, how do you guarantee zero chips or records get corrupted?',
    },
    replies: [
      {
        id: 'q-takeover-witty',
        type: 'witty',
        text: 'Visual chaos stays strictly CSS-deep. Type HOUSE, snap back to brass, and not a single chip goes missing.',
        bossReaction: 'Wait… you built a rescue backdoor against *me*?!',
      },
      {
        id: 'q-takeover-safe',
        type: 'safe',
        text: 'We separate services, validation rules, and mood priority so drops layer cleanly without mutating core data.',
        bossReaction: 'Sturdy engineering. I almost respect it.',
      },
      {
        id: 'q-takeover-cringe',
        type: 'cringe',
        text: 'Everything lives inside one giant file with global variables and fingers crossed!',
        bossReaction: 'A ticking time bomb! Step away from the terminal.',
      },
    ],
    counterExchange: {
      candidateLine: 'Careful, Boss—your monocle’s sweating just thinking about someone typing H-O-U-S-E.',
      bossReaction: 'Don’t you dare spell that word in my presence!',
    },
  },
];
