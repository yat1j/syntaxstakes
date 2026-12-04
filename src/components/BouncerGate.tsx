import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import {
  BOUNCER_LOCKOUT_SECONDS,
  BOUNCER_MAX_STRIKES,
  BOUNCER_QUESTIONS,
  BOUNCER_REJECTION_LINES,
  BOUNCER_WELCOME_LINES,
} from '../data/bouncerData';
import { VioletAvatar } from './VioletAvatar';

const LOCKED_UNTIL_KEY = 'the_house_bouncer_locked_until_v1';
const STRIKES_KEY = 'the_house_bouncer_strikes_v1';

interface ShuffledChoice {
  text: string;
  isCorrect: boolean;
}

interface ActiveQuiz {
  prompt: string;
  choices: ShuffledChoice[];
}

function buildShuffledQuiz(excludePrompt?: string): ActiveQuiz {
  const pool = BOUNCER_QUESTIONS.filter((q) => q.prompt !== excludePrompt);
  const picked = pool[Math.floor(Math.random() * pool.length)] ?? BOUNCER_QUESTIONS[0];
  const mapped: ShuffledChoice[] = picked.choices.map((text, idx) => ({
    text,
    isCorrect: idx === picked.correctIndex,
  }));
  for (let i = mapped.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
  }
  return { prompt: picked.prompt, choices: mapped };
}

function readLockedUntil(): number {
  try {
    const raw = window.sessionStorage.getItem(LOCKED_UNTIL_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function readStrikes(): number {
  try {
    const raw = window.sessionStorage.getItem(STRIKES_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export const BouncerGate: React.FC = () => {
  const { era, unlockBouncer } = useHouse();
  const [quiz, setQuiz] = useState<ActiveQuiz>(() => buildShuffledQuiz());
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [strikes, setStrikes] = useState<number>(() => readStrikes());
  const [lockedUntil, setLockedUntil] = useState<number>(() => readLockedUntil());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() => {
    const diff = Math.ceil((readLockedUntil() - Date.now()) / 1000);
    return diff > 0 ? diff : 0;
  });
  const [feedbackLine, setFeedbackLine] = useState<string>(
    'Hold it right there! Prove you actually belong at THE HOUSE before I unlatch the velvet rope.'
  );
  const [granted, setGranted] = useState(false);

  const lastRejectionIdxRef = useRef<number>(-1);

  const isLocked = remainingSeconds > 0;

  // Derive countdown strictly from lockedUntil timestamp so page refresh cannot bypass lockout
  useEffect(() => {
    const syncCountdown = () => {
      const diff = Math.ceil((lockedUntil - Date.now()) / 1000);
      if (diff > 0) {
        setRemainingSeconds(diff);
      } else {
        setRemainingSeconds(0);
        if (lockedUntil > 0) {
          setLockedUntil(0);
          setStrikes(0);
          try {
            window.sessionStorage.removeItem(LOCKED_UNTIL_KEY);
            window.sessionStorage.removeItem(STRIKES_KEY);
          } catch {
            // ignore
          }
          setFeedbackLine('Lockout expired. Try again—and read carefully this time.');
          setQuiz((prev) => buildShuffledQuiz(prev.prompt));
          setSelectedIdx(null);
        }
      }
    };

    syncCountdown();
    if (lockedUntil <= Date.now()) return;

    const timer = window.setInterval(syncCountdown, 250);
    return () => window.clearInterval(timer);
  }, [lockedUntil]);

  const pickRejectionLine = useCallback(() => {
    let idx = Math.floor(Math.random() * BOUNCER_REJECTION_LINES.length);
    if (idx === lastRejectionIdxRef.current) {
      idx = (idx + 1) % BOUNCER_REJECTION_LINES.length;
    }
    lastRejectionIdxRef.current = idx;
    return BOUNCER_REJECTION_LINES[idx];
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked || granted || selectedIdx === null) return;

    const chosen = quiz.choices[selectedIdx];
    if (!chosen) return;

    if (chosen.isCorrect) {
      setGranted(true);
      setStrikes(0);
      try {
        window.sessionStorage.removeItem(STRIKES_KEY);
        window.sessionStorage.removeItem(LOCKED_UNTIL_KEY);
      } catch {
        // ignore
      }
      const welcome =
        BOUNCER_WELCOME_LINES[Math.floor(Math.random() * BOUNCER_WELCOME_LINES.length)];
      setFeedbackLine(welcome);
      window.setTimeout(() => {
        unlockBouncer();
      }, 750);
      return;
    }

    const nextStrikes = strikes + 1;
    setStrikes(nextStrikes);
    try {
      window.sessionStorage.setItem(STRIKES_KEY, String(nextStrikes));
    } catch {
      // ignore
    }

    if (nextStrikes >= BOUNCER_MAX_STRIKES) {
      const until = Date.now() + BOUNCER_LOCKOUT_SECONDS * 1000;
      setLockedUntil(until);
      setRemainingSeconds(BOUNCER_LOCKOUT_SECONDS);
      try {
        window.sessionStorage.setItem(LOCKED_UNTIL_KEY, String(until));
      } catch {
        // ignore
      }
      setFeedbackLine(
        `Three strikes! Velvet rope locked for ${BOUNCER_LOCKOUT_SECONDS} seconds. Cool your heels.`
      );
      setSelectedIdx(null);
    } else {
      setFeedbackLine(
        `${pickRejectionLine()} (Strike ${nextStrikes} of ${BOUNCER_MAX_STRIKES})`
      );
      setQuiz((prev) => buildShuffledQuiz(prev.prompt));
      setSelectedIdx(null);
    }
  };

  const bouncerBadgeText = useMemo(() => {
    if (granted) return 'ACCESS GRANTED';
    if (isLocked) return `LOCKED · ${remainingSeconds}s`;
    return `VELVET ROPE · ${strikes}/${BOUNCER_MAX_STRIKES} STRIKES`;
  }, [granted, isLocked, remainingSeconds, strikes]);

  return (
    <main
      aria-label="THE HOUSE Bouncer Gate"
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 'clamp(1.25rem, 4vw, 2.5rem)',
      }}
    >
      <section
        className="editorial-card animate-fade-up"
        style={{
          width: '100%',
          maxWidth: '680px',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          position: 'relative',
          zIndex: 'var(--z-bouncer)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <span className="eyebrow">THE HOUSE · DOOR CHECK</span>
          <span
            className="mono"
            style={{
              fontSize: '0.72rem',
              padding: '0.25rem 0.65rem',
              borderRadius: '999px',
              border: '1px solid var(--border-strong)',
              color: isLocked ? '#fca5a5' : granted ? '#6bd49f' : 'var(--gold-sheen)',
              background: isLocked ? 'rgba(185, 28, 44, 0.18)' : 'rgba(201, 164, 92, 0.12)',
            }}
          >
            {bouncerBadgeText}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '1.25rem',
            marginBottom: '1.5rem',
          }}
        >
          <VioletAvatar
            expression={granted ? 'HAPPY' : 'SECURITY'}
            era={era}
            size="md"
            showMoodBadge
          />
          <div style={{ flex: '1 1 260px' }}>
            <h1 className="font-display" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', lineHeight: 1.1 }}>
              Violet Jester, Door Bouncer
            </h1>
            <p
              role="status"
              aria-live="polite"
              style={{
                marginTop: '0.55rem',
                padding: '0.75rem 0.95rem',
                borderRadius: '8px',
                background: 'rgba(12, 6, 20, 0.72)',
                border: '1px solid var(--border-subtle)',
                color: granted ? '#86efac' : isLocked ? '#fca5a5' : 'var(--ivory)',
                fontSize: '0.94rem',
              }}
            >
              “{feedbackLine}”
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <fieldset
            disabled={isLocked || granted}
            style={{
              border: '1px solid var(--border-subtle)',
              borderRadius: '10px',
              padding: '1.15rem',
              margin: 0,
              background: 'rgba(10, 5, 16, 0.5)',
            }}
          >
            <legend
              className="mono"
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--gold-muted)',
                paddingInline: '0.5rem',
              }}
            >
              Door Riddle
            </legend>

            <p style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.9rem' }}>
              {quiz.prompt}
            </p>

            <div style={{ display: 'grid', gap: '0.6rem' }}>
              {quiz.choices.map((choice, idx) => {
                const checked = selectedIdx === idx;
                return (
                  <label
                    key={`${quiz.prompt}-${idx}`}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.65rem',
                      padding: '0.75rem 0.9rem',
                      borderRadius: '8px',
                      border: checked
                        ? '1px solid var(--gold-muted)'
                        : '1px solid var(--border-subtle)',
                      background: checked
                        ? 'rgba(201, 164, 92, 0.14)'
                        : 'rgba(255, 255, 255, 0.02)',
                      cursor: isLocked || granted ? 'not-allowed' : 'pointer',
                      opacity: isLocked ? 0.55 : 1,
                    }}
                  >
                    <input
                      type="radio"
                      name="bouncer-choice"
                      checked={checked}
                      onChange={() => setSelectedIdx(idx)}
                      disabled={isLocked || granted}
                      style={{ marginTop: '0.2rem' }}
                    />
                    <span style={{ fontSize: '0.93rem' }}>{choice.text}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
              marginTop: '1.25rem',
            }}
          >
            <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--stone)' }}>
              PLAY-MONEY DEMO GATE · VIRTUAL CHIPS ONLY
            </p>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLocked || granted || selectedIdx === null}
              data-no-ambient-click="true"
            >
              {isLocked ? (
                <>
                  <Lock size={15} />
                  Locked ({remainingSeconds}s)
                </>
              ) : granted ? (
                <>
                  <ShieldCheck size={15} />
                  Entering THE HOUSE…
                </>
              ) : (
                'Present Answer'
              )}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};
