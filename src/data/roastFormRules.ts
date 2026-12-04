import { RoastFormValues, RoastValidationError } from '../types/domain';

export const ROAST_COMPLIMENTS = [
  'Clean entry. Sharp, precise, and actually ready for THE HOUSE. Your velvet seat is reserved!',
  'Immaculate form etiquette! Zero typos, zero chaos—my jester bells approve.',
];

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Deterministic first-failed-rule validation in strict field order:
 * 1. alias -> 2. email -> 3. phone -> 4. partySize -> 5. sessionDate
 */
export function validateRoastForm(values: RoastFormValues): RoastValidationError | null {
  // 1. Alias / Display Name
  const alias = values.alias.trim();
  if (!alias) {
    return {
      field: 'alias',
      code: 'alias_empty',
      roast: 'You gave me absolutely nothing. Even a blank playing card has more character.',
      fix: 'Enter a player alias between 3 and 24 characters.',
    };
  }
  if (alias.length < 3) {
    return {
      field: 'alias',
      code: 'alias_short',
      roast: 'That alias is shorter than a losing streak at Velvet 21.',
      fix: 'Use at least 3 characters (3–24 characters total).',
    };
  }
  if (alias.length > 24) {
    return {
      field: 'alias',
      code: 'alias_long',
      roast: 'That name is longer than a midnight poker blind level. Nobody’s fitting that on a chip.',
      fix: 'Trim your player alias down to 24 characters or fewer.',
    };
  }

  // 2. Email Address
  const email = values.email.trim();
  if (!email) {
    return {
      field: 'email',
      code: 'email_empty',
      roast: 'No email? Where am I supposed to send your virtual VIP invite—carrier pigeon?',
      fix: 'Enter an email address such as player@example.com.',
    };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return {
      field: 'email',
      code: 'email_invalid',
      roast: 'That email has left the building without an actual address.',
      fix: 'Use a valid format like name@example.com.',
    };
  }

  // 3. Phone Number
  const phone = values.phone.trim();
  if (!phone) {
    return {
      field: 'phone',
      code: 'phone_empty',
      roast: 'An empty phone box? Silent treatment won’t unlock the high-roller door.',
      fix: 'Enter a 10-digit phone number (optional country code like +91 allowed).',
    };
  }
  const digitsOnly = phone.replace(/[\s\-().]/g, '');
  if (!/^(\+?\d{1,3})?\d{10}$/.test(digitsOnly)) {
    return {
      field: 'phone',
      code: 'phone_invalid',
      roast: 'Those digits are doing interpretive dance instead of ringing a phone.',
      fix: 'Enter a valid 10-digit phone number (optional country code allowed, e.g. +91 98765 43210).',
    };
  }

  // 4. Party Size (1–8 integer)
  const rawParty = values.partySize.trim();
  if (!rawParty) {
    return {
      field: 'partySize',
      code: 'party_empty',
      roast: 'Zero clarity on headcount? Do I set out one chair or the whole auditorium?',
      fix: 'Enter a whole number from 1 to 8.',
    };
  }
  const parsedParty = Number(rawParty);
  if (!Number.isInteger(parsedParty)) {
    return {
      field: 'partySize',
      code: 'party_non_integer',
      roast: 'Fractional guests? Leave half-a-friend at the coat check, please.',
      fix: 'Choose a whole number between 1 and 8.',
    };
  }
  if (parsedParty < 1 || parsedParty > 8) {
    return {
      field: 'partySize',
      code: 'party_range',
      roast:
        parsedParty > 8
          ? 'Eight guests max! This is a casino table, not a campus stadium.'
          : 'Zero or negative guests? Ghosts don’t need a velvet seat reservation.',
      fix: 'Choose a whole number from 1 to 8.',
    };
  }

  // 5. Session Date (today or future)
  const dateStr = values.sessionDate.trim();
  if (!dateStr) {
    return {
      field: 'sessionDate',
      code: 'date_empty',
      roast: 'No date picked—are we just manifesting a festival night out of thin air?',
      fix: 'Select today or a future session date.',
    };
  }
  const todayStr = getTodayIsoDate();
  if (dateStr < todayStr) {
    return {
      field: 'sessionDate',
      code: 'date_past',
      roast: 'Time travel is not included with your VIP pass—1999 era mode notwithstanding.',
      fix: `Choose today (${todayStr}) or a future session date.`,
    };
  }

  return null;
}
