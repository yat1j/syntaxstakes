export type Suit = '♠' | '♥' | '♦' | '♣';
export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

export interface PlayingCard {
  suit: Suit;
  rank: Rank;
  id: string;
}

export type BlackjackOutcome =
  | 'player_blackjack'
  | 'player_win'
  | 'dealer_bust'
  | 'player_bust'
  | 'dealer_win'
  | 'push';

const SUITS: Suit[] = ['♠', '♥', '♦', '♣'];
const RANKS: Rank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export function createShuffledDeck(): PlayingCard[] {
  const deck: PlayingCard[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank, id: `${rank}${suit}-${Math.random().toString(36).slice(2, 6)}` });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function isRedSuit(suit: Suit): boolean {
  return suit === '♥' || suit === '♦';
}

export function evaluateHand(cards: PlayingCard[]): { total: number; isSoft: boolean; isBust: boolean; isNatural: boolean } {
  let total = 0;
  let aces = 0;

  for (const card of cards) {
    if (card.rank === 'A') {
      aces += 1;
      total += 11;
    } else if (card.rank === 'K' || card.rank === 'Q' || card.rank === 'J') {
      total += 10;
    } else {
      total += Number(card.rank);
    }
  }

  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }

  return {
    total,
    isSoft: aces > 0,
    isBust: total > 21,
    isNatural: cards.length === 2 && total === 21,
  };
}

export function settleBlackjackHand(
  playerCards: PlayingCard[],
  dealerCards: PlayingCard[],
  wager: number
): {
  outcome: BlackjackOutcome;
  payout: number;
  netChange: number;
  label: string;
} {
  const p = evaluateHand(playerCards);
  const d = evaluateHand(dealerCards);

  if (p.isBust) {
    return {
      outcome: 'player_bust',
      payout: 0,
      netChange: -wager,
      label: `Busted at ${p.total}. House takes the wager.`,
    };
  }

  if (p.isNatural && !d.isNatural) {
    const profit = Math.floor(wager * 1.5);
    return {
      outcome: 'player_blackjack',
      payout: wager + profit,
      netChange: profit,
      label: `Natural Blackjack! 3:2 payout (+${profit} chips).`,
    };
  }

  if (d.isNatural && !p.isNatural) {
    return {
      outcome: 'dealer_win',
      payout: 0,
      netChange: -wager,
      label: 'Dealer reveals Natural 21.',
    };
  }

  if (d.isBust) {
    return {
      outcome: 'dealer_bust',
      payout: wager * 2,
      netChange: wager,
      label: `Dealer busts at ${d.total}! You win +${wager} chips.`,
    };
  }

  if (p.total > d.total) {
    return {
      outcome: 'player_win',
      payout: wager * 2,
      netChange: wager,
      label: `${p.total} beats ${d.total}. +${wager} chips.`,
    };
  }

  if (p.total < d.total) {
    return {
      outcome: 'dealer_win',
      payout: 0,
      netChange: -wager,
      label: `Dealer holds ${d.total} against your ${p.total}.`,
    };
  }

  return {
    outcome: 'push',
    payout: wager,
    netChange: 0,
    label: `Push at ${p.total}. Wager returned.`,
  };
}

