import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Flame, Play, RotateCcw, ShieldAlert, Sparkles, Timer, Zap } from 'lucide-react';
import { BossAvatar } from '../components/BossAvatar';
import { VioletAvatar } from '../components/VioletAvatar';
import { useHouse } from '../context/HouseContext';
import {
  DIFFICULTY_CONFIG,
  INTERVIEW_QUESTIONS,
  INTERVIEW_RULES,
  RIVAL_BRAND,
  TIMEOUT_REACTIONS,
} from '../data/interviewData';
import {
  BossExpression,
  Difficulty,
  InterviewQuestion,
  InterviewReply,
  VioletExpression,
} from '../types/domain';

interface ShuffledQuestion {
  question: InterviewQuestion;
  replies: InterviewReply[];
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildShuffledDeck(): ShuffledQuestion[] {
  return shuffleArray(INTERVIEW_QUESTIONS).map((q) => ({
    question: q,
    replies: shuffleArray([...q.replies]),
  }));
}

function deriveCandidateExpression(confidence: number): Extract<VioletExpression, 'CONFIDENT' | 'NERVOUS' | 'PANICKING'> {
  if (confidence >= 70) return 'CONFIDENT';
  if (confidence >= 35) return 'NERVOUS';
  return 'PANICKING';
}

function deriveBossExpression(patience: number, lastHitWasGood: boolean): BossExpression {
  if (patience <= 0) return 'DEFEATED';
  if (patience <= 35) return 'SWEATING';
  if (patience <= 70 || lastHitWasGood) return 'IRRITATED';
  return 'SMUG';
}

export const HireOrFirePage: React.FC = () => {
  const {
    era,
    interviewRecord,
    recordInterviewOutcome,
    setContextualOverride,
    clearContextualOverride,
    pushMandatorySpeech,
  } = useHouse();

  const [phase, setPhase] = useState<'setup' | 'playing' | 'hired' | 'fired'>('setup');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [deck, setDeck] = useState<ShuffledQuestion[]>([]);
  const [roundIdx, setRoundIdx] = useState<number>(0);

  const [confidence, setConfidence] = useState<number>(INTERVIEW_RULES.initialConfidence);
  const [patience, setPatience] = useState<number>(INTERVIEW_RULES.initialPatience);
  const [wittyStreak, setWittyStreak] = useState<number>(0);
  const [totalWittyInGame, setTotalWittyInGame] = useState<number>(0);
  const [maxWittyStreakInGame, setMaxWittyStreakInGame] = useState<number>(0);
  const [counterUsed, setCounterUsed] = useState<boolean>(false);

  const [revealedChars, setRevealedChars] = useState<number>(0);
  const [typewriterDone, setTypewriterDone] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(10);

  const [bossLine, setBossLine] = useState<string>(
    'Take a seat, Jester. Let’s see if your festival platform holds up under Project Diamonds scrutiny.'
  );
  const [bossExpr, setBossExpr] = useState<BossExpression>('SMUG');
  const [comboFlash, setComboFlash] = useState<boolean>(false);
  const [shakeTarget, setShakeTarget] = useState<'confidence' | 'patience' | 'both' | null>(null);

  const typewriterTimerRef = useRef<number | null>(null);
  const countdownTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const turnResolvedRef = useRef<boolean>(false);

  const clearAllTimers = useCallback(() => {
    if (typewriterTimerRef.current !== null) {
      window.clearInterval(typewriterTimerRef.current);
      typewriterTimerRef.current = null;
    }
    if (countdownTimerRef.current !== null) {
      window.clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
      clearContextualOverride('interview');
    };
  }, [clearAllTimers, clearContextualOverride]);

  const currentItem = deck[roundIdx] ?? null;
  const fullPromptText = currentItem ? currentItem.question.prompts[difficulty] : '';
  const candidateExpr = useMemo(() => deriveCandidateExpression(confidence), [confidence]);

  // Sync Violet's interview mood override while game is active
  useEffect(() => {
    if (phase === 'playing') {
      setContextualOverride({
        source: 'interview',
        expression: candidateExpr,
      });
    } else if (phase === 'hired') {
      setContextualOverride({
        source: 'interview',
        expression: 'HAPPY',
      });
    } else if (phase === 'fired') {
      setContextualOverride({
        source: 'interview',
        expression: 'PANICKING',
      });
    } else {
      clearContextualOverride('interview');
    }
  }, [phase, candidateExpr, setContextualOverride, clearContextualOverride]);

  const startQuestionTimers = useCallback(
    (promptLen: number, diff: Difficulty) => {
      clearAllTimers();
      turnResolvedRef.current = false;
      setRevealedChars(0);
      setTypewriterDone(false);
      setSecondsLeft(DIFFICULTY_CONFIG[diff].seconds);

      let count = 0;
      typewriterTimerRef.current = window.setInterval(() => {
        count += 2;
        if (count >= promptLen) {
          setRevealedChars(promptLen);
          setTypewriterDone(true);
          if (typewriterTimerRef.current !== null) {
            window.clearInterval(typewriterTimerRef.current);
            typewriterTimerRef.current = null;
          }
        } else {
          setRevealedChars(count);
        }
      }, 24);
    },
    [clearAllTimers]
  );

  const startNewGame = (chosenDiff: Difficulty = difficulty) => {
    clearAllTimers();
    const freshDeck = buildShuffledDeck();
    setDifficulty(chosenDiff);
    setDeck(freshDeck);
    setRoundIdx(0);
    setConfidence(INTERVIEW_RULES.initialConfidence);
    setPatience(INTERVIEW_RULES.initialPatience);
    setWittyStreak(0);
    setTotalWittyInGame(0);
    setMaxWittyStreakInGame(0);
    setCounterUsed(false);
    setComboFlash(false);
    setShakeTarget(null);
    setBossExpr('SMUG');
    setBossLine('Hands on the table, Violet. The clock starts the instant I finish speaking.');
    setPhase('playing');
    if (freshDeck[0]) {
      startQuestionTimers(freshDeck[0].question.prompts[chosenDiff].length, chosenDiff);
    }
  };

  const resolveTurn = useCallback(
    (action: { kind: 'reply'; reply: InterviewReply } | { kind: 'timeout' } | { kind: 'counter' }) => {
      if (phase !== 'playing' || turnResolvedRef.current || !currentItem) return;
      turnResolvedRef.current = true;
      clearAllTimers();

      let nextConfidence = confidence;
      let nextPatience = patience;
      let nextStreak = wittyStreak;
      let nextTotalWitty = totalWittyInGame;
      let nextMaxStreak = maxWittyStreakInGame;
      let reaction = '';
      let shake: 'confidence' | 'patience' | 'both' | null = null;
      let hitCombo = false;
      let goodHit = false;

      if (action.kind === 'reply') {
        const { reply } = action;
        reaction = reply.bossReaction;

        if (reply.type === 'witty') {
          nextStreak = wittyStreak + 1;
          nextTotalWitty = totalWittyInGame + 1;
          nextMaxStreak = Math.max(maxWittyStreakInGame, nextStreak);
          const isCombo = nextStreak % INTERVIEW_RULES.effects.comboStreakThreshold === 0;
          const dmg = isCombo
            ? INTERVIEW_RULES.effects.wittyComboPatienceDamage
            : INTERVIEW_RULES.effects.wittyPatienceDamage;
          nextPatience = Math.max(0, patience - dmg);
          shake = 'patience';
          hitCombo = isCombo;
          goodHit = true;
          if (isCombo) {
            pushMandatorySpeech('WITTY COMBO ×3! Double patience hit!', 'COMBO!', 3000);
          }
        } else if (reply.type === 'safe') {
          nextStreak = 0;
          nextPatience = Math.max(0, patience - INTERVIEW_RULES.effects.safePatienceDamage);
          shake = 'patience';
          goodHit = true;
        } else {
          // cringe
          nextStreak = 0;
          nextConfidence = Math.max(0, confidence - INTERVIEW_RULES.effects.cringeConfidenceDamage);
          shake = 'confidence';
        }
      } else if (action.kind === 'timeout') {
        nextStreak = 0;
        nextConfidence = Math.max(0, confidence - INTERVIEW_RULES.effects.timeoutConfidenceDamage);
        reaction = TIMEOUT_REACTIONS[Math.floor(Math.random() * TIMEOUT_REACTIONS.length)];
        shake = 'confidence';
      } else if (action.kind === 'counter') {
        setCounterUsed(true);
        // Do NOT stack with witty combo
        nextStreak = 0;
        nextPatience = Math.max(0, patience - INTERVIEW_RULES.effects.counterQuestionPatienceDamage);
        nextConfidence = Math.min(100, confidence + INTERVIEW_RULES.effects.counterQuestionConfidenceHeal);
        reaction = currentItem.question.counterExchange.bossReaction;
        shake = 'both';
        goodHit = true;
        pushMandatorySpeech(
          currentItem.question.counterExchange.candidateLine,
          'COUNTER-QUESTION!',
          3800
        );
      }

      setConfidence(nextConfidence);
      setPatience(nextPatience);
      setWittyStreak(nextStreak);
      setTotalWittyInGame(nextTotalWitty);
      setMaxWittyStreakInGame(nextMaxStreak);
      setBossLine(reaction);
      setBossExpr(deriveBossExpression(nextPatience, goodHit));
      setComboFlash(hitCombo);
      setShakeTarget(shake);

      window.setTimeout(() => {
        setShakeTarget(null);
        setComboFlash(false);
      }, 650);

      // Immediate ending checks
      if (nextPatience <= 0) {
        recordInterviewOutcome(true, nextMaxStreak);
        setPhase('hired');
        pushMandatorySpeech("YOU'RE HIRED! Employee of the Month unlocked!", 'VICTORY', 4500);
        return;
      }

      if (nextConfidence <= 0) {
        recordInterviewOutcome(false, nextMaxStreak);
        setPhase('fired');
        pushMandatorySpeech('We’ll get back to you… Okay, rematch time!', 'REJECTED', 4000);
        return;
      }

      // Advance to next question (loop shuffled deck if all 10 exhausted)
      advanceTimerRef.current = window.setTimeout(() => {
        const nextIdx = (roundIdx + 1) % deck.length;
        setRoundIdx(nextIdx);
        const nextPrompt = deck[nextIdx].question.prompts[difficulty];
        startQuestionTimers(nextPrompt.length, difficulty);
      }, 1350);
    },
    [
      phase,
      currentItem,
      clearAllTimers,
      confidence,
      patience,
      wittyStreak,
      totalWittyInGame,
      maxWittyStreakInGame,
      pushMandatorySpeech,
      recordInterviewOutcome,
      roundIdx,
      deck,
      difficulty,
      startQuestionTimers,
    ]
  );

  // Start countdown ONLY after typewriter finishes revealing the full question
  useEffect(() => {
    if (phase !== 'playing' || !typewriterDone || turnResolvedRef.current) return;

    countdownTimerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (countdownTimerRef.current !== null) {
            window.clearInterval(countdownTimerRef.current);
            countdownTimerRef.current = null;
          }
          resolveTurn({ kind: 'timeout' });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (countdownTimerRef.current !== null) {
        window.clearInterval(countdownTimerRef.current);
        countdownTimerRef.current = null;
      }
    };
  }, [phase, typewriterDone, resolveTurn]);

  const counterUnlocked =
    totalWittyInGame >= INTERVIEW_RULES.effects.counterQuestionUnlockWittyCount && !counterUsed;

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.5rem, 4vw, 2.75rem)' }}>
      {/* Persistent Record Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1rem',
          marginBottom: '1.25rem',
        }}
      >
        <div>
          <span className="eyebrow">DROP 3 · RECRUITMENT SHOWDOWN</span>
          <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', marginTop: '0.2rem' }}>
            HIRE OR FIRE
          </h1>
          <p style={{ color: 'var(--stone)', fontSize: '0.93rem', marginTop: '0.3rem' }}>
            Violet Jester vs. {RIVAL_BRAND.alias} ({RIVAL_BRAND.name}). Drain his Patience to 0 before your Confidence hits 0.
          </p>
        </div>

        <div className="editorial-card" style={{ padding: '0.65rem 1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: '0.76rem' }}>
            WINS: <strong style={{ color: '#6bd49f' }}>{interviewRecord.wins}</strong>
          </span>
          <span className="mono" style={{ fontSize: '0.76rem' }}>
            LOSSES: <strong style={{ color: '#fca5a5' }}>{interviewRecord.losses}</strong>
          </span>
          <span className="mono" style={{ fontSize: '0.76rem' }}>
            BEST STREAK: <strong style={{ color: 'var(--gold-sheen)' }}>{interviewRecord.bestWittyStreak}</strong>
          </span>
          {interviewRecord.hired && (
            <span className="mono" style={{ fontSize: '0.76rem', color: '#fde047', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <Award size={14} /> CEO UNLOCKED
            </span>
          )}
        </div>
      </div>

      {/* SETUP SCREEN */}
      {phase === 'setup' && (
        <section className="editorial-card animate-fade-up" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.5rem',
              alignItems: 'center',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <VioletAvatar expression="CONFIDENT" era={era} size="md" hiredReward={interviewRecord.hired} />
              <div>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--gold-muted)' }}>CANDIDATE</div>
                <h2 className="font-display" style={{ fontSize: '1.6rem' }}>Violet Jester</h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--stone)' }}>Represents THE HOUSE. Witty replies deal -25 Patience (3× combo = -50!).</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <BossAvatar expression="SMUG" era={era} size="md" />
              <div>
                <div className="mono" style={{ fontSize: '0.72rem', color: '#fca5a5' }}>INTERVIEWER</div>
                <h2 className="font-display" style={{ fontSize: '1.6rem' }}>{RIVAL_BRAND.alias}</h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--stone)' }}>{RIVAL_BRAND.title}. Cringe (-20) or Timeout (-15) drains Confidence.</p>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '1.35rem' }}>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-muted)', marginBottom: '0.55rem' }}>
              SELECT INTERVIEW DIFFICULTY
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.75rem' }}>
              {(['easy', 'normal', 'hard'] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  aria-pressed={difficulty === d}
                  className="editorial-card"
                  style={{
                    padding: '0.9rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderColor: difficulty === d ? 'var(--gold-muted)' : 'var(--border-subtle)',
                    background: difficulty === d ? 'rgba(201, 164, 92, 0.14)' : undefined,
                  }}
                >
                  <div className="mono" style={{ fontWeight: 700, color: 'var(--gold-sheen)' }}>
                    {DIFFICULTY_CONFIG[d].label.toUpperCase()} ({DIFFICULTY_CONFIG[d].seconds}s)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--stone)', marginTop: '0.25rem' }}>
                    {DIFFICULTY_CONFIG[d].description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button type="button" onClick={() => startNewGame(difficulty)} className="btn btn-primary">
            <Play size={16} />
            Start Interview Showdown
          </button>
        </section>
      )}

      {/* ACTIVE INTERVIEW ROOM */}
      {phase === 'playing' && currentItem && (
        <section className="editorial-card" style={{ padding: 'clamp(1.25rem, 3.5vw, 2rem)', display: 'grid', gap: '1.3rem' }}>
          {/* Meters Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem' }}>
            <div className={shakeTarget === 'confidence' || shakeTarget === 'both' ? 'animate-shake' : ''}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-muted)' }}>CANDIDATE CONFIDENCE</span>
                <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>{confidence}/100</span>
              </div>
              <div role="progressbar" aria-valuenow={confidence} aria-valuemin={0} aria-valuemax={100} aria-label="Candidate Confidence" style={{ height: '12px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${confidence}%`,
                    height: '100%',
                    background: confidence >= 70 ? '#45a375' : confidence >= 35 ? '#d69842' : '#ef4444',
                    transition: 'width 280ms ease',
                  }}
                />
              </div>
            </div>

            <div className={shakeTarget === 'patience' || shakeTarget === 'both' ? 'animate-shake' : ''}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <span className="mono" style={{ fontSize: '0.74rem', color: '#fca5a5' }}>INTERVIEWER PATIENCE</span>
                <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>{patience}/100</span>
              </div>
              <div role="progressbar" aria-valuenow={patience} aria-valuemin={0} aria-valuemax={100} aria-label="Interviewer Patience" style={{ height: '12px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${patience}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #b91c2c, #f59e0b)',
                    transition: 'width 280ms ease',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Round, Combo, Countdown */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.72rem', padding: '0.2rem 0.55rem', borderRadius: '999px', border: '1px solid var(--border-subtle)' }}>
                ROUND {roundIdx + 1} · {currentItem.question.topic}
              </span>
              <span
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  padding: '0.2rem 0.55rem',
                  borderRadius: '999px',
                  border: '1px solid var(--gold-muted)',
                  color: comboFlash ? '#fde047' : 'var(--gold-sheen)',
                  background: comboFlash ? 'rgba(250, 204, 21, 0.25)' : 'transparent',
                }}
              >
                <Flame size={12} style={{ verticalAlign: 'middle', marginRight: '3px' }} />
                {comboFlash ? 'COMBO! -50 PATIENCE!' : `WITTY STREAK: ${wittyStreak}`}
              </span>
            </div>

            <div
              className="mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.92rem',
                fontWeight: 700,
                color: !typewriterDone ? 'var(--stone)' : secondsLeft <= 3 ? '#fca5a5' : 'var(--gold-sheen)',
              }}
            >
              <Timer size={16} />
              {typewriterDone ? `${secondsLeft}s` : 'Speaking…'}
            </div>
          </div>

          {/* Stage: Violet vs The Boss */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.1rem',
              alignItems: 'center',
              padding: '1rem',
              borderRadius: '10px',
              background: 'rgba(10, 5, 16, 0.55)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <VioletAvatar expression={candidateExpr} era={era} size="md" hiredReward={interviewRecord.hired} />
              <div>
                <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--gold-muted)' }}>VIOLET JESTER</div>
                <div style={{ fontSize: '0.86rem', color: 'var(--stone)', marginTop: '0.2rem' }}>
                  State: <strong style={{ color: 'var(--ivory)' }}>{candidateExpr}</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <BossAvatar expression={bossExpr} era={era} size="md" />
              <div>
                <div className="mono" style={{ fontSize: '0.7rem', color: '#fca5a5' }}>{RIVAL_BRAND.alias.toUpperCase()}</div>
                <p style={{ fontSize: '0.84rem', color: '#fecaca', marginTop: '0.2rem' }}>
                  “{bossLine}”
                </p>
              </div>
            </div>
          </div>

          {/* Question Typewriter */}
          <div
            style={{
              padding: '1.1rem',
              borderRadius: '10px',
              background: 'rgba(43, 9, 14, 0.4)',
              border: '1px solid rgba(185, 28, 44, 0.45)',
            }}
          >
            <div className="mono" style={{ fontSize: '0.7rem', color: '#fca5a5', marginBottom: '0.35rem' }}>
              THE BOSS ASKS ({difficulty.toUpperCase()}):
            </div>
            <p className="font-display" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.65rem)', lineHeight: 1.25 }}>
              {fullPromptText.slice(0, revealedChars)}
            </p>
          </div>

          {/* 3 Answer Choices + Counter-Question Super Move */}
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {currentItem.replies.map((reply) => (
              <button
                key={reply.id}
                type="button"
                disabled={!typewriterDone || turnResolvedRef.current}
                onClick={() => resolveTurn({ kind: 'reply', reply })}
                className="editorial-card"
                style={{
                  padding: '0.9rem 1.05rem',
                  textAlign: 'left',
                  cursor: typewriterDone ? 'pointer' : 'not-allowed',
                  opacity: typewriterDone ? 1 : 0.55,
                  color: 'var(--ivory)',
                  borderColor: 'var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <span style={{ fontSize: '0.94rem' }}>{reply.text}</span>
              </button>
            ))}

            <button
              type="button"
              disabled={!typewriterDone || !counterUnlocked || turnResolvedRef.current}
              onClick={() => resolveTurn({ kind: 'counter' })}
              className="btn btn-brass"
              style={{ marginTop: '0.25rem', justifyContent: 'space-between' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Zap size={15} />
                Counter-Question Super Move (-35 Boss Patience, +10 Confidence)
              </span>
              <span className="mono" style={{ fontSize: '0.7rem' }}>
                {counterUsed
                  ? 'USED'
                  : counterUnlocked
                  ? 'READY!'
                  : `LOCKED (${totalWittyInGame}/2 WITTY)`}
              </span>
            </button>
          </div>
        </section>
      )}

      {/* HIRED ENDING */}
      {phase === 'hired' && (
        <section
          className="editorial-card animate-fade-up"
          style={{
            padding: 'clamp(1.75rem, 4vw, 2.75rem)',
            borderColor: '#f3cc73',
            textAlign: 'center',
          }}
        >
          <span className="eyebrow" style={{ justifyContent: 'center' }}>INTERVIEW VERDICT · PATIENCE 0</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', color: '#fde68a', marginTop: '0.35rem' }}>
            YOU&apos;RE HIRED!
          </h2>
          <p style={{ color: 'var(--stone)', maxWidth: '54ch', margin: '0.5rem auto 1.4rem' }}>
            The Boss’s monocle cracked under your wit. Violet Jester unlocked the{' '}
            <strong style={{ color: 'var(--gold-sheen)' }}>Employee of the Month / CEO Badge</strong> across THE HOUSE!
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <VioletAvatar expression="HAPPY" era={era} size="lg" hiredReward />
            <BossAvatar expression="DEFEATED" era={era} size="lg" />
          </div>

          <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--gold-muted)', marginBottom: '1.35rem' }}>
            <Sparkles size={15} style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
            Record: {interviewRecord.wins}W – {interviewRecord.losses}L · Best Streak: {interviewRecord.bestWittyStreak}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => startNewGame(difficulty)} className="btn btn-primary">
              <RotateCcw size={15} />
              Rematch
            </button>
            <Link to="/casino" className="btn btn-brass">
              Return to THE HOUSE
            </Link>
          </div>
        </section>
      )}

      {/* FIRED / REJECTION ENDING */}
      {phase === 'fired' && (
        <section
          className="editorial-card animate-fade-up"
          style={{
            padding: 'clamp(1.75rem, 4vw, 2.75rem)',
            borderColor: '#b91c2c',
            textAlign: 'center',
          }}
        >
          <span className="eyebrow" style={{ justifyContent: 'center', color: '#fca5a5' }}>
            INTERVIEW VERDICT · CONFIDENCE 0
          </span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)', color: '#fecaca', marginTop: '0.35rem' }}>
            We&apos;ll get back to you…
          </h2>
          <p style={{ color: 'var(--stone)', maxWidth: '52ch', margin: '0.5rem auto 1.4rem' }}>
            “{bossLine}”
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <VioletAvatar expression="PANICKING" era={era} size="lg" />
            <BossAvatar expression="SMUG" era={era} size="lg" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => startNewGame(difficulty)} className="btn btn-primary">
              <RotateCcw size={15} />
              Rematch
            </button>
            <Link to="/casino" className="btn btn-ghost">
              <ShieldAlert size={15} />
              Return to THE HOUSE
            </Link>
          </div>
        </section>
      )}
    </main>
  );
};
