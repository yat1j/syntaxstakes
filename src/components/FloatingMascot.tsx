import React from 'react';
import { X } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import { VIOLET_IDENTITY } from '../data/mascotConfig';
import { VioletAvatar } from './VioletAvatar';

export const FloatingMascot: React.FC = () => {
  const {
    era,
    activeExpression,
    moodTransitionKey,
    speechBubble,
    dismissBubble,
    interviewRecord,
    setAmbientMoodState,
    bouncerUnlocked,
    takeoverPhase,
  } = useHouse();

  if (!bouncerUnlocked) return null;

  return (
    <aside
      aria-label="Violet Jester Floor Commentator"
      style={{
        position: 'fixed',
        right: 'clamp(0.75rem, 2vw, 1.5rem)',
        bottom: 'clamp(0.75rem, 2vw, 1.5rem)',
        zIndex: 'var(--z-mascot)',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '0.75rem',
        pointerEvents: 'none',
        maxWidth: 'calc(100vw - 1.5rem)',
      }}
    >
      {speechBubble && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up"
          style={{
            pointerEvents: 'auto',
            maxWidth: 'min(310px, 65vw)',
            padding: '0.78rem 0.95rem',
            borderRadius: era === '1999' ? '2px' : '12px',
            background:
              era === '1999'
                ? '#f4ebd2'
                : 'linear-gradient(155deg, rgba(36, 17, 60, 0.97), rgba(16, 8, 28, 0.98))',
            color: era === '1999' ? '#160c20' : 'var(--ivory)',
            border:
              era === '1999'
                ? '2px solid #000000'
                : '1px solid var(--border-strong)',
            boxShadow:
              era === '1999'
                ? '4px 4px 0 #000000'
                : '0 14px 36px rgba(0, 0, 0, 0.65)',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginBottom: '0.28rem',
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: era === '1999' ? '#5c2685' : 'var(--gold-muted)',
                fontWeight: 700,
              }}
            >
              {speechBubble.subtext || VIOLET_IDENTITY.name}
            </span>
            <button
              type="button"
              onClick={dismissBubble}
              aria-label="Dismiss mascot comment"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'inherit',
                opacity: 0.7,
                cursor: 'pointer',
                padding: '2px',
                display: 'inline-flex',
              }}
            >
              <X size={13} />
            </button>
          </div>
          <p style={{ fontSize: '0.84rem', lineHeight: 1.4 }}>{speechBubble.text}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setAmbientMoodState('HAPPY', true)}
        data-no-ambient-click="true"
        title={`${VIOLET_IDENTITY.name} — Mood: ${activeExpression}. Click for a greeting.`}
        aria-label={`${VIOLET_IDENTITY.name}, current mood ${activeExpression}`}
        style={{
          pointerEvents: 'auto',
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        <VioletAvatar
          expression={activeExpression}
          era={era}
          size="sm"
          hiredReward={interviewRecord.hired}
          caged={takeoverPhase === 'TAKEN_OVER'}
          transitionKey={moodTransitionKey}
          showMoodBadge
        />
      </button>
    </aside>
  );
};
