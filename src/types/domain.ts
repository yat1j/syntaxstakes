export type EraId = '1999' | '2010' | '2077';

export interface PlayerStats {
  gamesPlayed: number;
  wins: number;
  biggestWin: number;
}

export interface ChipTransaction {
  id: string;
  type: 'starter_grant' | 'wager' | 'payout' | 'push' | 'adjustment';
  signedAmount: number;
  resultingBalance: number;
  source: string;
  reason: string;
  createdAt: string;
  idempotencyKey: string;
}

export interface Player {
  id: string;
  displayName: string;
  username: string;
  chips: number;
  createdAt: string;
  isDemo: boolean;
  stats: PlayerStats;
  achievements: string[];
}

export interface LeaderboardEntry {
  id: string;
  displayName: string;
  username: string;
  chips: number;
  rank: number;
  isCurrentPlayer: boolean;
  isDemoSeed: boolean;
  badge?: string;
}

export type TableStatus = 'OPEN' | 'FULL' | 'CLOSED';
export type GameType = 'roulette' | 'blackjack' | 'poker' | 'baccarat';

export interface CasinoTable {
  id: string;
  slug: string;
  name: string;
  gameType: GameType;
  subtitle: string;
  description: string;
  rules: string[];
  status: TableStatus;
  occupancy: number;
  capacity: number;
  minBet: number;
  maxBet: number;
  playable: boolean;
  tag: string;
  route: string;
}

export type PulseEventType =
  | 'table_joined'
  | 'table_full'
  | 'table_reopened'
  | 'roulette_round'
  | 'blackjack_round'
  | 'leaderboard_shift'
  | 'achievement'
  | 'interview_result'
  | 'feedback_viewed'
  | 'takeover'
  | 'roast_form';

export interface PulseEvent {
  id: string;
  type: PulseEventType;
  message: string;
  detail?: string;
  timestamp: string;
  isSimulated: boolean;
}

export type VioletExpression =
  | 'HAPPY'
  | 'BORED'
  | 'MISSED YOU'
  | 'ANNOYED'
  | 'CONFIDENT'
  | 'NERVOUS'
  | 'PANICKING'
  | 'NEUTRAL'
  | 'SAD'
  | 'SCARED'
  | 'SECURITY'
  | 'SMUG';

export type BossExpression = 'SMUG' | 'IRRITATED' | 'SWEATING' | 'DEFEATED';

export type InteractionCategory =
  | 'click'
  | 'scrollBottom'
  | 'typing'
  | 'imageHover'
  | 'copy'
  | 'doubleClick'
  | 'resize';

export type ReplyType = 'witty' | 'safe' | 'cringe';
export type Difficulty = 'easy' | 'normal' | 'hard';

export interface InterviewReply {
  id: string;
  type: ReplyType;
  text: string;
  bossReaction: string;
}

export interface InterviewQuestion {
  id: string;
  topic: string;
  prompts: Record<Difficulty, string>;
  replies: [InterviewReply, InterviewReply, InterviewReply];
  counterExchange: {
    candidateLine: string;
    bossReaction: string;
  };
}

export interface InterviewRecord {
  wins: number;
  losses: number;
  bestWittyStreak: number;
  hired: boolean;
  lastPlayedAt?: string;
}

export interface RawFeedbackRecord {
  id: string;
  author: string;
  /** Pipe/semicolon-encoded row: rating;timestamp;photo;comment */
  rawLine: string;
  isBackwardsComment?: boolean;
}

export interface ParsedFeedbackEntry {
  id: string;
  author: string;
  romanRating: string;
  numericRating: number;
  timestampSeconds: number;
  formattedDateIST: string;
  photoUrl: string | null;
  comment: string;
  violetReaction: string;
}

export type TakeoverPhase = 'IDLE' | 'BREAKING' | 'TAKEN_OVER' | 'RESTORING' | 'RESCUED';

export interface BouncerQuestion {
  id: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
}

export type RoastFieldKey = 'alias' | 'email' | 'phone' | 'partySize' | 'sessionDate';

export interface RoastFormValues {
  alias: string;
  email: string;
  phone: string;
  partySize: string;
  sessionDate: string;
  notes: string;
}

export interface RoastValidationError {
  field: RoastFieldKey;
  code: string;
  roast: string;
  fix: string;
}

export interface ToastMessage {
  id: string;
  kind: 'info' | 'success' | 'error';
  title: string;
  description?: string;
}

export interface RouletteRoundRecord {
  id: string;
  number: number;
  color: 'red' | 'black' | 'green';
  betType: 'red' | 'black' | 'odd' | 'even';
  wager: number;
  payout: number;
  netChange: number;
  won: boolean;
  timestamp: string;
}
