import { INITIAL_TABLES } from '../data/tables';
import {
  CasinoTable,
  ChipTransaction,
  InterviewRecord,
  LeaderboardEntry,
  Player,
  PulseEvent,
  PulseEventType,
} from '../types/domain';

export const STARTING_CHIPS = 1000;
export const IS_BACKEND_CONFIGURED = Boolean(import.meta.env.VITE_API_BASE_URL);

const STORAGE_KEYS = {
  PLAYER: 'the_house_active_player_v2',
  PROFILES: 'the_house_registered_profiles_v2',
  CLAIMED_STARTERS: 'the_house_claimed_starters_v2',
  LEDGER: 'the_house_chip_ledger_v2',
  PULSE: 'the_house_pulse_events_v2',
  INTERVIEW: 'the_house_interview_record_v2',
  ERA: 'the_house_selected_era_v2',
} as const;

interface SeedRival {
  id: string;
  displayName: string;
  username: string;
  chips: number;
  badge?: string;
}

const DEMO_RIVALS: SeedRival[] = [
  { id: 'npc-1', displayName: 'Nadia Vance', username: 'nadiavance', chips: 2450, badge: 'High Roller (Demo)' },
  { id: 'npc-2', displayName: 'Arjun Rao', username: 'arjun_21', chips: 1820, badge: 'Card Shark (Demo)' },
  { id: 'npc-3', displayName: 'Elena K.', username: 'elena_k', chips: 1410 },
  { id: 'npc-4', displayName: 'Marcus Sterling', username: 'msterling', chips: 1180 },
  { id: 'npc-5', displayName: 'Priya Nair', username: 'priyanair', chips: 920 },
  { id: 'npc-6', displayName: 'Devon Mercer', username: 'dmercer', chips: 640 },
];

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function buildInitialPulse(): PulseEvent[] {
  const now = Date.now();
  return [
    {
      id: 'pulse-seed-1',
      type: 'table_joined',
      message: 'nadiavance took seat #4 at The Crimson Wheel',
      detail: 'Table occupancy 5/8',
      timestamp: new Date(now - 1000 * 60 * 3).toISOString(),
      isSimulated: true,
    },
    {
      id: 'pulse-seed-2',
      type: 'table_full',
      message: 'The Velvet Hold’em Lounge reached capacity (6/6)',
      detail: 'Queue closed while final hand finishes',
      timestamp: new Date(now - 1000 * 60 * 8).toISOString(),
      isSimulated: true,
    },
    {
      id: 'pulse-seed-3',
      type: 'roulette_round',
      message: 'arjun_21 landed 17 Black on The Crimson Wheel',
      detail: '+200 virtual chips (Demo Seed)',
      timestamp: new Date(now - 1000 * 60 * 14).toISOString(),
      isSimulated: true,
    },
    {
      id: 'pulse-seed-4',
      type: 'table_reopened',
      message: 'Velvet 21 reopened two seats for the fest rush',
      detail: '4/7 seats occupied',
      timestamp: new Date(now - 1000 * 60 * 21).toISOString(),
      isSimulated: true,
    },
  ];
}

export function validateRegistrationInput(
  displayName: string,
  username: string
): { valid: boolean; displayNameError?: string; usernameError?: string } {
  const cleanDisplay = displayName.trim();
  const cleanUser = username.trim().toLowerCase();

  let displayNameError: string | undefined;
  let usernameError: string | undefined;

  if (!cleanDisplay) {
    displayNameError = 'Display name is required.';
  } else if (cleanDisplay.length < 2 || cleanDisplay.length > 32) {
    displayNameError = 'Display name must be between 2 and 32 characters.';
  }

  if (!cleanUser) {
    usernameError = 'Username is required.';
  } else if (!/^[a-z0-9_]{3,20}$/.test(cleanUser)) {
    usernameError = 'Use 3–20 lowercase letters, numbers, or underscores only.';
  }

  return {
    valid: !displayNameError && !usernameError,
    displayNameError,
    usernameError,
  };
}

export const houseService = {
  getSavedEra(): '1999' | '2010' | '2077' {
    try {
      const val = window.localStorage.getItem(STORAGE_KEYS.ERA);
      if (val === '1999' || val === '2010' || val === '2077') return val;
    } catch {
      // ignore
    }
    return '2077';
  },

  saveEra(era: '1999' | '2010' | '2077'): void {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ERA, era);
    } catch {
      // ignore
    }
  },

  getActivePlayer(): Player | null {
    const player = safeReadJson<Player | null>(STORAGE_KEYS.PLAYER, null);
    if (!player || typeof player.username !== 'string' || typeof player.chips !== 'number') {
      return null;
    }
    return player;
  },

  getLedgerForPlayer(username: string): ChipTransaction[] {
    const all = safeReadJson<Record<string, ChipTransaction[]>>(STORAGE_KEYS.LEDGER, {});
    return Array.isArray(all[username]) ? all[username] : [];
  },

  appendLedgerEntry(username: string, entry: ChipTransaction): boolean {
    const all = safeReadJson<Record<string, ChipTransaction[]>>(STORAGE_KEYS.LEDGER, {});
    const existing = Array.isArray(all[username]) ? all[username] : [];
    // Idempotency check prevents duplicate settlement entries
    if (existing.some((tx) => tx.idempotencyKey === entry.idempotencyKey)) {
      return false;
    }
    all[username] = [entry, ...existing].slice(0, 40);
    safeWriteJson(STORAGE_KEYS.LEDGER, all);
    return true;
  },

  async registerOrSignInPlayer(
    displayName: string,
    username: string
  ): Promise<{ player: Player; grantedStarter: boolean }> {
    const cleanDisplay = displayName.trim();
    const normalizedUsername = username.trim().toLowerCase();

    await new Promise((resolve) => setTimeout(resolve, 260));

    const existingProfiles = safeReadJson<Record<string, Player>>(STORAGE_KEYS.PROFILES, {});
    const claimedStarters = safeReadJson<string[]>(STORAGE_KEYS.CLAIMED_STARTERS, []);

    const existing = existingProfiles[normalizedUsername];
    if (existing) {
      const updated: Player = {
        ...existing,
        displayName: cleanDisplay || existing.displayName,
      };
      existingProfiles[normalizedUsername] = updated;
      safeWriteJson(STORAGE_KEYS.PROFILES, existingProfiles);
      safeWriteJson(STORAGE_KEYS.PLAYER, updated);
      return { player: updated, grantedStarter: false };
    }

    const alreadyClaimed = claimedStarters.includes(normalizedUsername);
    const startingBalance = alreadyClaimed ? 0 : STARTING_CHIPS;

    const newPlayer: Player = {
      id: `plr-${normalizedUsername}`,
      displayName: cleanDisplay,
      username: normalizedUsername,
      chips: startingBalance,
      createdAt: new Date().toISOString(),
      isDemo: !IS_BACKEND_CONFIGURED,
      stats: {
        gamesPlayed: 0,
        wins: 0,
        biggestWin: 0,
      },
      achievements: [],
    };

    if (!alreadyClaimed) {
      safeWriteJson(STORAGE_KEYS.CLAIMED_STARTERS, [...claimedStarters, normalizedUsername]);
      this.appendLedgerEntry(normalizedUsername, {
        id: `tx-starter-${normalizedUsername}`,
        type: 'starter_grant',
        signedAmount: STARTING_CHIPS,
        resultingBalance: STARTING_CHIPS,
        source: 'Registration',
        reason: 'One-time festival starter virtual chips',
        createdAt: new Date().toISOString(),
        idempotencyKey: `starter-${normalizedUsername}`,
      });
    }

    existingProfiles[normalizedUsername] = newPlayer;
    safeWriteJson(STORAGE_KEYS.PROFILES, existingProfiles);
    safeWriteJson(STORAGE_KEYS.PLAYER, newPlayer);

    this.recordPulseEvent({
      type: 'table_joined',
      message: `${normalizedUsername} checked into THE HOUSE guest ledger`,
      detail: alreadyClaimed ? 'Returning guest' : `Granted ${STARTING_CHIPS} starter chips`,
      isSimulated: false,
    });

    return { player: newPlayer, grantedStarter: !alreadyClaimed };
  },

  enterGuestDemoMode(): { player: Player; grantedStarter: boolean } {
    const existing = this.getActivePlayer();
    if (existing) return { player: existing, grantedStarter: false };

    const profiles = safeReadJson<Record<string, Player>>(STORAGE_KEYS.PROFILES, {});
    const claimed = safeReadJson<string[]>(STORAGE_KEYS.CLAIMED_STARTERS, []);

    if (profiles['fest_guest']) {
      safeWriteJson(STORAGE_KEYS.PLAYER, profiles['fest_guest']);
      return { player: profiles['fest_guest'], grantedStarter: false };
    }

    const alreadyClaimed = claimed.includes('fest_guest');
    const guest: Player = {
      id: 'plr-fest_guest',
      displayName: 'Fest Guest',
      username: 'fest_guest',
      chips: alreadyClaimed ? 0 : STARTING_CHIPS,
      createdAt: new Date().toISOString(),
      isDemo: true,
      stats: { gamesPlayed: 0, wins: 0, biggestWin: 0 },
      achievements: [],
    };

    if (!alreadyClaimed) {
      safeWriteJson(STORAGE_KEYS.CLAIMED_STARTERS, [...claimed, 'fest_guest']);
      this.appendLedgerEntry('fest_guest', {
        id: 'tx-starter-fest_guest',
        type: 'starter_grant',
        signedAmount: STARTING_CHIPS,
        resultingBalance: STARTING_CHIPS,
        source: 'Guest Entry',
        reason: 'One-time festival starter virtual chips',
        createdAt: new Date().toISOString(),
        idempotencyKey: 'starter-fest_guest',
      });
    }
    profiles['fest_guest'] = guest;
    safeWriteJson(STORAGE_KEYS.PROFILES, profiles);
    safeWriteJson(STORAGE_KEYS.PLAYER, guest);
    return { player: guest, grantedStarter: !alreadyClaimed };
  },

  signOut(): void {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.PLAYER);
    } catch {
      // ignore
    }
  },

  applyGameSettlement(params: {
    roundId: string;
    source: string;
    reason: string;
    netChange: number;
    won: boolean;
    profitAmount?: number;
    achievementToGrant?: string;
  }): Player | null {
    const current = this.getActivePlayer();
    if (!current) return null;

    const nextChips = Math.max(0, current.chips + params.netChange);
    const txType: ChipTransaction['type'] =
      params.netChange > 0 ? 'payout' : params.netChange < 0 ? 'wager' : 'push';

    // Guard against duplicate settlement of the same roundId
    const recorded = this.appendLedgerEntry(current.username, {
      id: `tx-${params.roundId}`,
      type: txType,
      signedAmount: params.netChange,
      resultingBalance: nextChips,
      source: params.source,
      reason: params.reason,
      createdAt: new Date().toISOString(),
      idempotencyKey: params.roundId,
    });

    if (!recorded) {
      return current;
    }

    const nextStats = {
      gamesPlayed: current.stats.gamesPlayed + 1,
      wins: current.stats.wins + (params.won ? 1 : 0),
      biggestWin: Math.max(current.stats.biggestWin, params.profitAmount ?? 0),
    };

    const achievements = [...current.achievements];
    if (params.achievementToGrant && !achievements.includes(params.achievementToGrant)) {
      achievements.push(params.achievementToGrant);
    }

    const updated: Player = {
      ...current,
      chips: nextChips,
      stats: nextStats,
      achievements,
    };

    const profiles = safeReadJson<Record<string, Player>>(STORAGE_KEYS.PROFILES, {});
    profiles[updated.username] = updated;
    safeWriteJson(STORAGE_KEYS.PROFILES, profiles);
    safeWriteJson(STORAGE_KEYS.PLAYER, updated);
    return updated;
  },

  grantAchievement(label: string): Player | null {
    const current = this.getActivePlayer();
    if (!current) return null;
    if (current.achievements.includes(label)) return current;

    const updated: Player = {
      ...current,
      achievements: [...current.achievements, label],
    };
    const profiles = safeReadJson<Record<string, Player>>(STORAGE_KEYS.PROFILES, {});
    profiles[updated.username] = updated;
    safeWriteJson(STORAGE_KEYS.PROFILES, profiles);
    safeWriteJson(STORAGE_KEYS.PLAYER, updated);
    return updated;
  },

  getTables(): CasinoTable[] {
    return INITIAL_TABLES;
  },

  getLeaderboard(options?: { includeDemoRivals?: boolean }): LeaderboardEntry[] {
    const includeRivals = options?.includeDemoRivals ?? true;
    const active = this.getActivePlayer();
    const profiles = safeReadJson<Record<string, Player>>(STORAGE_KEYS.PROFILES, {});

    const combinedMap = new Map<string, Omit<LeaderboardEntry, 'rank'>>();

    if (includeRivals) {
      for (const rival of DEMO_RIVALS) {
        combinedMap.set(rival.username, {
          id: rival.id,
          displayName: rival.displayName,
          username: rival.username,
          chips: rival.chips,
          isCurrentPlayer: active?.username === rival.username,
          isDemoSeed: true,
          badge: rival.badge,
        });
      }
    }

    for (const profile of Object.values(profiles)) {
      combinedMap.set(profile.username, {
        id: profile.id,
        displayName: profile.displayName,
        username: profile.username,
        chips: profile.chips,
        isCurrentPlayer: active?.username === profile.username,
        isDemoSeed: false,
        badge: profile.achievements[0],
      });
    }

    const sorted = Array.from(combinedMap.values()).sort((a, b) => {
      if (b.chips !== a.chips) return b.chips - a.chips;
      return a.username.localeCompare(b.username);
    });

    return sorted.map((entry, idx) => ({
      ...entry,
      rank: idx + 1,
    }));
  },

  getPulseEvents(): PulseEvent[] {
    const existing = safeReadJson<PulseEvent[] | null>(STORAGE_KEYS.PULSE, null);
    if (!existing || !Array.isArray(existing) || existing.length === 0) {
      const seed = buildInitialPulse();
      safeWriteJson(STORAGE_KEYS.PULSE, seed);
      return seed;
    }
    return existing;
  },

  recordPulseEvent(input: {
    type: PulseEventType;
    message: string;
    detail?: string;
    isSimulated?: boolean;
  }): PulseEvent[] {
    const current = this.getPulseEvents();
    const entry: PulseEvent = {
      id: `pulse-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: input.type,
      message: input.message,
      detail: input.detail,
      timestamp: new Date().toISOString(),
      isSimulated: input.isSimulated ?? false,
    };
    const next = [entry, ...current].slice(0, 22);
    safeWriteJson(STORAGE_KEYS.PULSE, next);
    return next;
  },

  getInterviewRecord(): InterviewRecord {
    const fallback: InterviewRecord = {
      wins: 0,
      losses: 0,
      bestWittyStreak: 0,
      hired: false,
    };
    const raw = safeReadJson<Partial<InterviewRecord> | null>(STORAGE_KEYS.INTERVIEW, null);
    if (!raw || typeof raw !== 'object') return fallback;
    return {
      wins: typeof raw.wins === 'number' && Number.isFinite(raw.wins) && raw.wins >= 0 ? raw.wins : 0,
      losses: typeof raw.losses === 'number' && Number.isFinite(raw.losses) && raw.losses >= 0 ? raw.losses : 0,
      bestWittyStreak:
        typeof raw.bestWittyStreak === 'number' &&
          Number.isFinite(raw.bestWittyStreak) &&
          raw.bestWittyStreak >= 0
          ? raw.bestWittyStreak
          : 0,
      hired: Boolean(raw.hired),
      lastPlayedAt: typeof raw.lastPlayedAt === 'string' ? raw.lastPlayedAt : undefined,
    };
  },

  saveInterviewOutcome(params: {
    won: boolean;
    maxWittyStreakInGame: number;
  }): InterviewRecord {
    const prev = this.getInterviewRecord();
    const updated: InterviewRecord = {
      wins: prev.wins + (params.won ? 1 : 0),
      losses: prev.losses + (params.won ? 0 : 1),
      bestWittyStreak: Math.max(prev.bestWittyStreak, params.maxWittyStreakInGame),
      hired: prev.hired || params.won,
      lastPlayedAt: new Date().toISOString(),
    };
    safeWriteJson(STORAGE_KEYS.INTERVIEW, updated);
    return updated;
  },
};

