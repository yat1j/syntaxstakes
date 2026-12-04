import { BouncerQuestion } from '../types/domain';

export const BOUNCER_LOCKOUT_SECONDS = 15;
export const BOUNCER_MAX_STRIKES = 3;

export const BOUNCER_REJECTION_LINES = [
  'Nice guess—still wrong. Velvet rope stays latched, pal.',
  'Denied! Even The Boss’s intern knows the House rules better than that.',
  'Not quite. Brush up on the brochure before stepping onto the felt!',
  'Incorrect! My jester bells do not jingle for wild guesses.',
];

export const BOUNCER_WELCOME_LINES = [
  'Sharp answer! Velvet rope’s open—welcome to THE HOUSE.',
  'Pass granted! Step onto the floor and keep your virtual chips clever.',
];

export const BOUNCER_QUESTIONS: BouncerQuestion[] = [
  {
    id: 'bq-currency',
    prompt: 'What kind of currency is wagered inside THE HOUSE?',
    choices: [
      'Play-money virtual chips only — zero real-money value',
      'Real campus tuition credits',
      'Live cryptocurrency withdrawals',
    ],
    correctIndex: 0,
  },
  {
    id: 'bq-starter',
    prompt: 'How often does a registered player receive the starting chip grant?',
    choices: [
      'Strictly once per unique username',
      'Every time you hit browser Refresh (F5)',
      'Whenever you double-click the logo',
    ],
    correctIndex: 0,
  },
  {
    id: 'bq-eras',
    prompt: 'Which three visual eras can you switch between in THE HOUSE?',
    choices: [
      '1999, 2010, and 2077 (NOW)',
      '1890, 1950, and 3000',
      'Light Mode, Dark Mode, and Sepia',
    ],
    correctIndex: 0,
  },
  {
    id: 'bq-roulette',
    prompt: 'Which wagers are supported at The Crimson Wheel (Roulette)?',
    choices: [
      'Red / Black and Odd / Even with 1:1 virtual-chip payouts',
      'Real-money wire transfers',
      'Custom stock options',
    ],
    correctIndex: 0,
  },
  {
    id: 'bq-tables',
    prompt: 'What happens if a casino table is marked FULL or CLOSED?',
    choices: [
      'Joining is disabled until seats open or doors unlatch',
      'You automatically kick someone out',
      'It pays double chips for clicking faster',
    ],
    correctIndex: 0,
  },
  {
    id: 'bq-rival',
    prompt: 'Who interviews Violet Jester in the HIRE OR FIRE showdown?',
    choices: [
      'The Boss — King of Diamonds',
      'A random spreadsheet macro',
      'Nobody — it is a silent quiz',
    ],
    correctIndex: 0,
  },
  {
    id: 'bq-pulse',
    prompt: 'What is HOUSE PULSE designed to display?',
    choices: [
      'Meaningful table, round, and leaderboard events with honest demo labeling',
      'Private player passwords',
      'Bank card authorizations',
    ],
    correctIndex: 0,
  },
  {
    id: 'bq-runaway',
    prompt: 'How many times does the hero “ENTER THE HOUSE” button dodge the mouse before giving up?',
    choices: [
      'Three escapes, then it surrenders on the fourth approach',
      'Forever—even for keyboard users',
      'Zero times unless you pay 500 chips',
    ],
    correctIndex: 0,
  },
];
