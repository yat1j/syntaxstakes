import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AMBIENT_MOOD_DIALOGUE,
  INTERACTION_DIALOGUE,
} from '../data/mascotConfig';
import { houseService } from '../services/houseService';
import {
  CasinoTable,
  ChipTransaction,
  EraId,
  InteractionCategory,
  InterviewRecord,
  LeaderboardEntry,
  Player,
  PulseEvent,
  PulseEventType,
  TakeoverPhase,
  ToastMessage,
  VioletExpression,
} from '../types/domain';

type AmbientMood = 'HAPPY' | 'BORED' | 'MISSED YOU' | 'ANNOYED';

interface ContextualOverride {
  source: 'interview' | 'roast' | 'feedback';
  expression: VioletExpression;
  bubbleTitle?: string;
  bubbleText?: string;
}

interface SpeechBubbleState {
  id: number;
  text: string;
  subtext?: string;
  isMandatory: boolean;
}

const BOUNCER_SESSION_KEY = 'the_house_bouncer_unlocked_v1';
const TAKEOVER_DONE_KEY = 'the_house_takeover_done_v1';

interface HouseContextValue {
  // Era
  era: EraId;
  setEra: (era: EraId) => void;

  // Player & Casino Data
  player: Player | null;
  ledger: ChipTransaction[];
  tables: CasinoTable[];
  leaderboard: LeaderboardEntry[];
  pulseEvents: PulseEvent[];
  interviewRecord: InterviewRecord;
  registerPlayer: (displayName: string, username: string) => Promise<{ player: Player; grantedStarter: boolean }>;
  enterGuestDemo: () => void;
  signOut: () => void;
  settleRound: (params: {
    roundId: string;
    source: string;
    reason: string;
    netChange: number;
    won: boolean;
    profitAmount?: number;
    achievementToGrant?: string;
  }) => Player | null;
  grantAchievement: (label: string) => void;
  pushPulseEvent: (input: {
    type: PulseEventType;
    message: string;
    detail?: string;
    isSimulated?: boolean;
  }) => void;
  recordInterviewOutcome: (won: boolean, maxWittyStreakInGame: number) => void;
  refreshData: () => void;

  // Mascot & Moods (Drops 1, 2, 3, 5, 6, 7, 8)
  activeExpression: VioletExpression;
  ambientMood: AmbientMood;
  moodTransitionKey: number;
  speechBubble: SpeechBubbleState | null;
  triggerInteractionComment: (category: InteractionCategory) => void;
  pushMandatorySpeech: (text: string, subtext?: string, durationMs?: number) => void;
  setAmbientMoodState: (mood: AmbientMood, speak?: boolean) => void;
  setContextualOverride: (override: ContextualOverride | null) => void;
  clearContextualOverride: (source: ContextualOverride['source']) => void;
  dismissBubble: () => void;

  // Drop 7 Bouncer
  bouncerUnlocked: boolean;
  unlockBouncer: () => void;

  // Drop 6 Hostile Takeover
  takeoverPhase: TakeoverPhase;
  triggerTakeoverNow: () => void;
  rescueFromTakeover: () => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const HouseContext = createContext<HouseContextValue | null>(null);

export const HouseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Era state
  const [era, setEraState] = useState<EraId>(() => houseService.getSavedEra());
  useEffect(() => {
    document.documentElement.setAttribute('data-era', era);
    houseService.saveEra(era);
  }, [era]);
  const setEra = useCallback((next: EraId) => {
    setEraState(next);
  }, []);

  // Core Casino State
  const [player, setPlayer] = useState<Player | null>(() => houseService.getActivePlayer());
  const [ledger, setLedger] = useState<ChipTransaction[]>(() => {
    const active = houseService.getActivePlayer();
    return active ? houseService.getLedgerForPlayer(active.username) : [];
  });
  const [tables] = useState<CasinoTable[]>(() => houseService.getTables());
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => houseService.getLeaderboard());
  const [pulseEvents, setPulseEvents] = useState<PulseEvent[]>(() => houseService.getPulseEvents());
  const [interviewRecord, setInterviewRecord] = useState<InterviewRecord>(() =>
    houseService.getInterviewRecord()
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const refreshData = useCallback(() => {
    const active = houseService.getActivePlayer();
    setPlayer(active);
    setLedger(active ? houseService.getLedgerForPlayer(active.username) : []);
    setLeaderboard(houseService.getLeaderboard());
    setPulseEvents(houseService.getPulseEvents());
    setInterviewRecord(houseService.getInterviewRecord());
  }, []);

  const addToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushPulseEvent = useCallback(
    (input: { type: PulseEventType; message: string; detail?: string; isSimulated?: boolean }) => {
      const next = houseService.recordPulseEvent(input);
      setPulseEvents(next);
    },
    []
  );

  const registerPlayer = useCallback(
    async (displayName: string, username: string) => {
      const result = await houseService.registerOrSignInPlayer(displayName, username);
      refreshData();
      return result;
    },
    [refreshData]
  );

  const enterGuestDemo = useCallback(() => {
    const res = houseService.enterGuestDemoMode();
    refreshData();
    if (res.grantedStarter) {
      addToast({
        kind: 'success',
        title: 'Guest Pass Issued',
        description: '1,000 virtual chips credited once for fest_guest (Local Demo Mode).',
      });
    }
  }, [refreshData, addToast]);

  const signOut = useCallback(() => {
    houseService.signOut();
    refreshData();
    addToast({
      kind: 'info',
      title: 'Session Ended',
      description: 'You signed out of your current guest ledger.',
    });
  }, [refreshData, addToast]);

  const settleRound = useCallback(
    (params: {
      roundId: string;
      source: string;
      reason: string;
      netChange: number;
      won: boolean;
      profitAmount?: number;
      achievementToGrant?: string;
    }) => {
      const updated = houseService.applyGameSettlement(params);
      refreshData();
      return updated;
    },
    [refreshData]
  );

  const grantAchievement = useCallback(
    (label: string) => {
      houseService.grantAchievement(label);
      refreshData();
    },
    [refreshData]
  );

  const recordInterviewOutcome = useCallback(
    (won: boolean, maxWittyStreakInGame: number) => {
      const updated = houseService.saveInterviewOutcome({ won, maxWittyStreakInGame });
      setInterviewRecord(updated);
      if (won) {
        houseService.grantAchievement('Employee of the Month');
        pushPulseEvent({
          type: 'achievement',
          message: 'Violet Jester outsmarted The Boss and unlocked Employee of the Month!',
          detail: `Best witty streak: ${updated.bestWittyStreak}`,
          isSimulated: false,
        });
      } else {
        pushPulseEvent({
          type: 'interview_result',
          message: 'The Boss rejected an interview run in Hire or Fire',
          detail: 'Rematch ready',
          isSimulated: false,
        });
      }
      refreshData();
    },
    [pushPulseEvent, refreshData]
  );

  // =========================================================================
  // DROP 7: BOUNCER GATE (sessionStorage-backed)
  // =========================================================================
  const [bouncerUnlocked, setBouncerUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(BOUNCER_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const unlockBouncer = useCallback(() => {
    try {
      window.sessionStorage.setItem(BOUNCER_SESSION_KEY, 'true');
    } catch {
      // ignore
    }
    setBouncerUnlocked(true);
  }, []);

  // =========================================================================
  // MASCOT & MOODS (Drops 1, 2, 3, 5, 6, 7, 8)
  // =========================================================================
  const [ambientMood, setAmbientMood] = useState<AmbientMood>('HAPPY');
  const [contextualOverride, setContextualOverrideState] = useState<ContextualOverride | null>(null);
  const [moodTransitionKey, setMoodTransitionKey] = useState<number>(0);
  const [speechBubble, setSpeechBubble] = useState<SpeechBubbleState | null>(null);

  const bubbleTimerRef = useRef<number | null>(null);
  const lastAmbientCommentTimeRef = useRef<number>(0);
  const lastLineIndexRef = useRef<Record<string, number>>({});
  const idleTimerRef = useRef<number | null>(null);
  const wasHiddenRef = useRef<boolean>(false);

  const dismissBubble = useCallback(() => {
    if (bubbleTimerRef.current !== null) {
      window.clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = null;
    }
    setSpeechBubble(null);
  }, []);

  const showBubbleInternal = useCallback(
    (text: string, subtext: string | undefined, isMandatory: boolean, durationMs: number) => {
      if (bubbleTimerRef.current !== null) {
        window.clearTimeout(bubbleTimerRef.current);
        bubbleTimerRef.current = null;
      }
      setSpeechBubble({
        id: Date.now() + Math.random(),
        text,
        subtext,
        isMandatory,
      });
      if (durationMs > 0) {
        bubbleTimerRef.current = window.setTimeout(() => {
          setSpeechBubble(null);
          bubbleTimerRef.current = null;
        }, durationMs);
      }
    },
    []
  );

  const pushMandatorySpeech = useCallback(
    (text: string, subtext?: string, durationMs = 4500) => {
      showBubbleInternal(text, subtext, true, durationMs);
    },
    [showBubbleInternal]
  );

  const pickNonRepeatingLine = useCallback((bucketKey: string, lines: string[]): string => {
    if (lines.length === 0) return '';
    if (lines.length === 1) return lines[0];
    const prevIdx = lastLineIndexRef.current[bucketKey] ?? -1;
    let nextIdx = Math.floor(Math.random() * lines.length);
    if (nextIdx === prevIdx) {
      nextIdx = (prevIdx + 1) % lines.length;
    }
    lastLineIndexRef.current[bucketKey] = nextIdx;
    return lines[nextIdx];
  }, []);

  const triggerInteractionComment = useCallback(
    (category: InteractionCategory) => {
      if (!bouncerUnlocked) return;
      // Do not overwrite active mandatory contextual bubble (like Roast error)
      if (contextualOverride?.source === 'roast') return;
      const now = Date.now();
      if (now - lastAmbientCommentTimeRef.current < 2000) {
        return; // Drop 1: max 1 ambient comment every 2 seconds
      }
      lastAmbientCommentTimeRef.current = now;
      const line = pickNonRepeatingLine(`int-${category}`, INTERACTION_DIALOGUE[category]);
      showBubbleInternal(line, undefined, false, 3000); // Drop 1: fade out after 3 seconds
    },
    [bouncerUnlocked, contextualOverride, pickNonRepeatingLine, showBubbleInternal]
  );

  const setAmbientMoodState = useCallback(
    (mood: AmbientMood, speak = true) => {
      setAmbientMood((prev) => {
        if (prev !== mood) {
          setMoodTransitionKey((k) => k + 1);
        }
        return mood;
      });
      if (speak && !contextualOverride) {
        const line = pickNonRepeatingLine(`mood-${mood}`, AMBIENT_MOOD_DIALOGUE[mood].lines);
        pushMandatorySpeech(line, `Mood: ${mood}`, 3800);
      }
    },
    [contextualOverride, pickNonRepeatingLine, pushMandatorySpeech]
  );

  const setContextualOverride = useCallback((override: ContextualOverride | null) => {
    setContextualOverrideState(override);
    setMoodTransitionKey((k) => k + 1);
  }, []);

  const clearContextualOverride = useCallback((source: ContextualOverride['source']) => {
    setContextualOverrideState((prev) => {
      if (prev?.source === source) {
        setMoodTransitionKey((k) => k + 1);
        return null;
      }
      return prev;
    });
  }, []);

  // =========================================================================
  // DROP 6: HOSTILE TAKEOVER LIFECYCLE
  // =========================================================================
  const [takeoverPhase, setTakeoverPhase] = useState<TakeoverPhase>('IDLE');
  const takeoverDelayTimerRef = useRef<number | null>(null);
  const takeoverSequenceTimerRef = useRef<number | null>(null);
  const rescueRestoreTimerRef = useRef<number | null>(null);

  const clearTakeoverTimers = useCallback(() => {
    if (takeoverDelayTimerRef.current !== null) {
      window.clearTimeout(takeoverDelayTimerRef.current);
      takeoverDelayTimerRef.current = null;
    }
    if (takeoverSequenceTimerRef.current !== null) {
      window.clearTimeout(takeoverSequenceTimerRef.current);
      takeoverSequenceTimerRef.current = null;
    }
    if (rescueRestoreTimerRef.current !== null) {
      window.clearTimeout(rescueRestoreTimerRef.current);
      rescueRestoreTimerRef.current = null;
    }
  }, []);

  const startTakeoverSequence = useCallback(() => {
    clearTakeoverTimers();
    try {
      window.sessionStorage.setItem(TAKEOVER_DONE_KEY, 'true');
    } catch {
      // ignore
    }
    setTakeoverPhase('BREAKING');
    setMoodTransitionKey((k) => k + 1);
    pushMandatorySpeech(
      'Uh oh—something’s rattling the velvet walls! Stay sharp!',
      'HOSTILE TAKEOVER INCOMING',
      5000
    );

    takeoverSequenceTimerRef.current = window.setTimeout(() => {
      setTakeoverPhase('TAKEN_OVER');
      setMoodTransitionKey((k) => k + 1);
      pushPulseEvent({
        type: 'takeover',
        message: 'The Boss (King of Diamonds) initiated a hostile takeover of THE HOUSE!',
        detail: 'Type HOUSE to restore the casino',
        isSimulated: false,
      });
    }, 5000);
  }, [clearTakeoverTimers, pushMandatorySpeech, pushPulseEvent]);

  const triggerTakeoverNow = useCallback(() => {
    if (!bouncerUnlocked) return;
    if (takeoverPhase === 'BREAKING' || takeoverPhase === 'TAKEN_OVER' || takeoverPhase === 'RESTORING') {
      return;
    }
    startTakeoverSequence();
  }, [bouncerUnlocked, takeoverPhase, startTakeoverSequence]);

  const rescueFromTakeover = useCallback(() => {
    if (takeoverPhase !== 'TAKEN_OVER') return;
    clearTakeoverTimers();
    setTakeoverPhase('RESTORING');
    setMoodTransitionKey((k) => k + 1);

    rescueRestoreTimerRef.current = window.setTimeout(() => {
      setTakeoverPhase('RESCUED');
      setAmbientMood('HAPPY');
      setMoodTransitionKey((k) => k + 1);
      pushMandatorySpeech(
        'We’re back! Thanks for spelling HOUSE—The Boss’s pinstripe takeover is toast!',
        'RESCUED · HAPPY',
        4500
      );
      pushPulseEvent({
        type: 'takeover',
        message: 'Guests restored THE HOUSE and expelled King of Diamonds!',
        detail: 'All chips and games preserved intact',
        isSimulated: false,
      });
    }, 1050);
  }, [takeoverPhase, clearTakeoverTimers, pushMandatorySpeech, pushPulseEvent]);

  // Schedule Drop 6 once per session, 30–60s after passing Bouncer gate (or immediate via ?takeover=1)
  useEffect(() => {
    if (!bouncerUnlocked) return;

    const params = new URLSearchParams(window.location.search);
    const forceTakeover = params.get('takeover') === '1';

    let alreadyRan = false;
    try {
      alreadyRan = window.sessionStorage.getItem(TAKEOVER_DONE_KEY) === 'true';
    } catch {
      alreadyRan = false;
    }

    if (forceTakeover) {
      takeoverDelayTimerRef.current = window.setTimeout(() => {
        startTakeoverSequence();
      }, 1200);
      return () => clearTakeoverTimers();
    }

    if (alreadyRan) return;

    const delayMs = 30000 + Math.floor(Math.random() * 30001); // 30s to 60s
    takeoverDelayTimerRef.current = window.setTimeout(() => {
      startTakeoverSequence();
    }, delayMs);

    return () => clearTakeoverTimers();
  }, [bouncerUnlocked, startTakeoverSequence, clearTakeoverTimers]);

  // Keyboard listener for Drop 6 rescue word "HOUSE" (ignores form inputs)
  useEffect(() => {
    if (takeoverPhase !== 'TAKEN_OVER') return;
    let buffer = '';
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
        buffer = (buffer + e.key.toUpperCase()).slice(-5);
        if (buffer === 'HOUSE') {
          rescueFromTakeover();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [takeoverPhase, rescueFromTakeover]);

  // =========================================================================
  // DROP 1 & 2 GLOBAL INTERACTION, IDLE (15s BORED), AND VISIBILITY (MISSED YOU)
  // =========================================================================
  useEffect(() => {
    if (!bouncerUnlocked) return;

    let lastActivityThrottle = 0;
    let lastResizeThrottle = 0;
    let lastScrollBottomTime = 0;

    const resetIdleTimer = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = window.setTimeout(() => {
        setAmbientMood((curr) => {
          if (curr !== 'BORED') {
            setMoodTransitionKey((k) => k + 1);
          }
          return 'BORED';
        });
        if (!contextualOverride && takeoverPhase !== 'BREAKING' && takeoverPhase !== 'TAKEN_OVER') {
          const line = pickNonRepeatingLine('mood-BORED', AMBIENT_MOOD_DIALOGUE.BORED.lines);
          showBubbleInternal(line, 'Mood: BORED', false, 3800);
        }
      }, 15000);
    };

    const handleUserActivity = () => {
      const now = Date.now();
      if (now - lastActivityThrottle < 450) return;
      lastActivityThrottle = now;
      setAmbientMood((curr) => (curr === 'BORED' ? 'HAPPY' : curr));
      resetIdleTimer();
    };

    const handleGlobalClick = (e: MouseEvent) => {
      handleUserActivity();
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button, a')) {
        // Don't fire ambient click spam if inside a form submit or runaway button (they handle own speech)
        if (!target.closest('[data-no-ambient-click="true"]')) {
          triggerInteractionComment('click');
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      handleUserActivity();
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') &&
        e.key.length === 1
      ) {
        triggerInteractionComment('typing');
      }
    };

    const handleScroll = () => {
      handleUserActivity();
      const now = Date.now();
      const docHeight = document.documentElement.scrollHeight;
      const scrollBottom = window.innerHeight + window.scrollY;
      if (docHeight > window.innerHeight + 120 && scrollBottom >= docHeight - 40) {
        if (now - lastScrollBottomTime > 4000) {
          lastScrollBottomTime = now;
          triggerInteractionComment('scrollBottom');
        }
      }
    };

    const handleCopy = () => {
      handleUserActivity();
      triggerInteractionComment('copy');
    };

    const handleDblClick = () => {
      handleUserActivity();
      triggerInteractionComment('doubleClick');
    };

    const handleResize = () => {
      const now = Date.now();
      if (now - lastResizeThrottle < 900) return;
      lastResizeThrottle = now;
      triggerInteractionComment('resize');
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        wasHiddenRef.current = true;
      } else if (wasHiddenRef.current) {
        wasHiddenRef.current = false;
        setAmbientMood('MISSED YOU');
        setMoodTransitionKey((k) => k + 1);
        if (!contextualOverride && takeoverPhase !== 'BREAKING' && takeoverPhase !== 'TAKEN_OVER') {
          const line = pickNonRepeatingLine(
            'mood-MISSED YOU',
            AMBIENT_MOOD_DIALOGUE['MISSED YOU'].lines
          );
          showBubbleInternal(line, 'Mood: MISSED YOU', true, 4200);
        }
        resetIdleTimer();
      }
    };

    resetIdleTimer();
    window.addEventListener('mousemove', handleUserActivity, { passive: true });
    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('copy', handleCopy);
    window.addEventListener('dblclick', handleDblClick);
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
      window.removeEventListener('mousemove', handleUserActivity);
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('copy', handleCopy);
      window.removeEventListener('dblclick', handleDblClick);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [
    bouncerUnlocked,
    contextualOverride,
    takeoverPhase,
    pickNonRepeatingLine,
    showBubbleInternal,
    triggerInteractionComment,
  ]);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  // =========================================================================
  // CHARACTER EXPRESSION PRIORITY RESOLUTION
  // =========================================================================
  const activeExpression: VioletExpression = useMemo(() => {
    if (takeoverPhase === 'BREAKING' || takeoverPhase === 'TAKEN_OVER') {
      return 'SCARED';
    }
    if (takeoverPhase === 'RESTORING') {
      return 'HAPPY';
    }
    if (!bouncerUnlocked) {
      return 'SECURITY';
    }
    if (contextualOverride) {
      return contextualOverride.expression;
    }
    return ambientMood;
  }, [takeoverPhase, bouncerUnlocked, contextualOverride, ambientMood]);

  const value: HouseContextValue = {
    era,
    setEra,
    player,
    ledger,
    tables,
    leaderboard,
    pulseEvents,
    interviewRecord,
    registerPlayer,
    enterGuestDemo,
    signOut,
    settleRound,
    grantAchievement,
    pushPulseEvent,
    recordInterviewOutcome,
    refreshData,
    activeExpression,
    ambientMood,
    moodTransitionKey,
    speechBubble,
    triggerInteractionComment,
    pushMandatorySpeech,
    setAmbientMoodState,
    setContextualOverride,
    clearContextualOverride,
    dismissBubble,
    bouncerUnlocked,
    unlockBouncer,
    takeoverPhase,
    triggerTakeoverNow,
    rescueFromTakeover,
    toasts,
    addToast,
    dismissToast,
  };

  return <HouseContext.Provider value={value}>{children}</HouseContext.Provider>;
};

export function useHouse(): HouseContextValue {
  const ctx = useContext(HouseContext);
  if (!ctx) throw new Error('useHouse must be used inside HouseProvider');
  return ctx;
}
