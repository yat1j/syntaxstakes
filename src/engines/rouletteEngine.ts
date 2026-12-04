export type RouletteBetType = 'red' | 'black' | 'odd' | 'even';
export type RouletteColor = 'red' | 'black' | 'green';

const RED_NUMBERS = new Set([
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
]);

export function getRouletteColor(n: number): RouletteColor {
  if (n === 0) return 'green';
  return RED_NUMBERS.has(n) ? 'red' : 'black';
}

export function validateRouletteWager(
  wager: number,
  balance: number,
  minBet: number,
  maxBet: number
): string | null {
  if (!Number.isFinite(wager) || !Number.isInteger(wager) || wager <= 0) {
    return 'Enter a whole-number chip wager.';
  }
  if (wager < minBet) {
    return `Minimum table wager is ${minBet} chips.`;
  }
  if (wager > maxBet) {
    return `Maximum table wager is ${maxBet} chips.`;
  }
  if (wager > balance) {
    return 'Insufficient virtual chips for this wager.';
  }
  return null;
}

export interface RouletteResolution {
  number: number;
  color: RouletteColor;
  betType: RouletteBetType;
  wager: number;
  won: boolean;
  payout: number;
  netChange: number;
}

export function spinRouletteRound(
  betType: RouletteBetType,
  wager: number
): RouletteResolution {
  const number = Math.floor(Math.random() * 37);
  const color = getRouletteColor(number);

  let won = false;
  if (number !== 0) {
    if (betType === 'red') won = color === 'red';
    else if (betType === 'black') won = color === 'black';
    else if (betType === 'odd') won = number % 2 === 1;
    else if (betType === 'even') won = number % 2 === 0;
  }

  const payout = won ? wager * 2 : 0;
  const netChange = won ? wager : -wager;

  return {
    number,
    color,
    betType,
    wager,
    won,
    payout,
    netChange,
  };
}

