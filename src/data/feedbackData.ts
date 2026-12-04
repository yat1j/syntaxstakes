import { ParsedFeedbackEntry, RawFeedbackRecord } from '../types/domain';

function makeGuestAvatarBase64(initials: string, bg: string, ring: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="48" fill="${bg}"/><circle cx="48" cy="48" r="44" fill="none" stroke="${ring}" stroke-width="3"/><text x="48" y="56" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="bold" fill="#f5eee0">${initials}</text></svg>`;
  const url = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  return btoa(url);
}

/**
 * Exact 5-record dataset formatted as: rating;timestamp;photo;comment
 * Ratings: III, IV, V, II, V -> mean = (3 + 4 + 5 + 2 + 5) / 5 = 3.8 / 5 -> NEUTRAL mood.
 * One comment is stored backwards and reversed at runtime.
 */
export const RAW_FEEDBACK_DATASET: RawFeedbackRecord[] = [
  {
    id: 'fb-01',
    author: 'Nadia V.',
    rawLine: `III;1764841200;${makeGuestAvatarBase64('NV', '#3a1b54', '#e2c27d')};Solid roulette spin and clean rules, though the poker lounge was full when I arrived.`,
  },
  {
    id: 'fb-02',
    author: 'Arjun R.',
    rawLine: `IV;1764852000;${makeGuestAvatarBase64('AR', '#5a1628', '#e2c27d')};Switching between 1999, 2010, and 2077 without losing my chip stack feels wickedly polished.`,
  },
  {
    id: 'fb-03',
    author: 'Elena K.',
    rawLine: `V;1764862800;${makeGuestAvatarBase64('EK', '#1b382c', '#e2c27d')};Violet’s mood swings and the Runaway Button got a laugh out of the entire judging row!`,
  },
  {
    id: 'fb-04',
    author: 'Marcus S.',
    rawLine: `II;1764873600;${makeGuestAvatarBase64('MS', '#2f203d', '#c9a45c')};.spihc eerf rof hserfer ot deirt I nehw em detsaor tsuj teloiV dna tsol I`,
    isBackwardsComment: true,
  },
  {
    id: 'fb-05',
    author: 'Priya N.',
    rawLine: `V;1764884400;${makeGuestAvatarBase64('PN', '#4b1f6f', '#f3cc73')};Hire or Fire against The Boss is peak hackathon comedy. Counter-Question clutch saved my run!`,
  },
];

const ROMAN_MAP: Record<string, number> = {
  I: 1,
  II: 2,
  III: 3,
  IV: 4,
  V: 5,
};

export function parseRomanNumeral(roman: string): number {
  const key = roman.trim().toUpperCase();
  return ROMAN_MAP[key] ?? 0;
}

export function formatUnixToIST(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return 'Unknown date';
  try {
    return (
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date(seconds * 1000)) + ' IST'
    );
  } catch {
    return new Date(seconds * 1000).toLocaleString();
  }
}

export function decodeBase64Url(encoded: string): string | null {
  try {
    const trimmed = encoded.trim();
    if (!trimmed) return null;
    const decoded = window.atob(trimmed);
    if (
      decoded.startsWith('http://') ||
      decoded.startsWith('https://') ||
      decoded.startsWith('/') ||
      decoded.startsWith('data:image/')
    ) {
      return decoded;
    }
    return null;
  } catch {
    return null;
  }
}

function getVioletReactionForRating(rating: number, author: string): string {
  if (rating >= 5) {
    return `Five stars from ${author}! Polishing my gold jester bells as we speak.`;
  }
  if (rating >= 4) {
    return `Four out of five! ${author} appreciates proper craft and honest odds.`;
  }
  if (rating === 3) {
    return `Fair call, ${author}—velvet ropes mean full tables stay full!`;
  }
  return `Tough crowd, ${author}—and no, refreshing still won’t print free chips!`;
}

export function parseFeedbackLedger(records: RawFeedbackRecord[] = RAW_FEEDBACK_DATASET): {
  entries: ParsedFeedbackEntry[];
  averageRating: number;
  feedbackMood: 'HAPPY' | 'NEUTRAL' | 'SAD';
} {
  const parsed: ParsedFeedbackEntry[] = records.map((rec) => {
    const parts = rec.rawLine.split(';');
    const romanRating = (parts[0] ?? 'III').trim();
    const timestampSeconds = Number(parts[1] ?? 0);
    const encodedPhoto = parts[2] ?? '';
    const rawComment = parts.slice(3).join(';');

    const numericRating = parseRomanNumeral(romanRating);
    const comment = rec.isBackwardsComment
      ? rawComment.split('').reverse().join('')
      : rawComment;
    const photoUrl = decodeBase64Url(encodedPhoto);

    return {
      id: rec.id,
      author: rec.author,
      romanRating,
      numericRating,
      timestampSeconds,
      formattedDateIST: formatUnixToIST(timestampSeconds),
      photoUrl,
      comment,
      violetReaction: getVioletReactionForRating(numericRating, rec.author),
    };
  });

  // Sort newest first
  parsed.sort((a, b) => b.timestampSeconds - a.timestampSeconds);

  const validRatings = parsed.filter((p) => p.numericRating > 0);
  const sum = validRatings.reduce((acc, item) => acc + item.numericRating, 0);
  const averageRating =
    validRatings.length > 0 ? Math.round((sum / validRatings.length) * 10) / 10 : 0;

  let feedbackMood: 'HAPPY' | 'NEUTRAL' | 'SAD' = 'NEUTRAL';
  if (averageRating >= 4) feedbackMood = 'HAPPY';
  else if (averageRating < 3) feedbackMood = 'SAD';

  return { entries: parsed, averageRating, feedbackMood };
}
