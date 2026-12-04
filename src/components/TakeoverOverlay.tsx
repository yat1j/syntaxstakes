import React, { useState } from 'react';
import { AlertTriangle, KeyRound } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import { RIVAL_BRAND } from '../data/interviewData';
import { BossAvatar } from './BossAvatar';
import { VioletAvatar } from './VioletAvatar';

export const TakeoverOverlay: React.FC = () => {
  const { era, takeoverPhase, rescueFromTakeover } = useHouse();
  const [touchCode, setTouchCode] = useState('');

  if (takeoverPhase !== 'BREAKING' && takeoverPhase !== 'TAKEN_OVER' && takeoverPhase !== 'RESTORING') {
    return null;
  }

  if (takeoverPhase === 'BREAKING') {
    return (
      <div
        role="alert"
        aria-live="assertive"
        style={{
          position: 'fixed',
          top: '4.75rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 'var(--z-takeover)',
          padding: '0.65rem 1.25rem',
          borderRadius: '999px',
          background: 'rgba(130, 14, 28, 0.95)',
          border: '1px solid #fca5a5',
          color: '#fff5f5',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.55rem',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.65)',
          pointerEvents: 'none',
        }}
      >
        <AlertTriangle size={16} />
        <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em' }}>
          SECURITY BREACH · PROJECT DIAMONDS INCURSION
        </span>
      </div>
    );
  }

  if (takeoverPhase === 'RESTORING') {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 'var(--z-takeover)',
          display: 'grid',
          placeItems: 'center',
          background: 'rgba(10, 5, 16, 0.65)',
          backdropFilter: 'blur(4px)',
          pointerEvents: 'none',
        }}
      >
        <div
          className="editorial-card"
          style={{
            padding: '1.5rem 2.2rem',
            textAlign: 'center',
            borderColor: 'var(--gold-muted)',
          }}
        >
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            RESTORATION COMPLETE
          </p>
          <h2 className="font-display" style={{ fontSize: '2rem', marginTop: '0.35rem' }}>
            THE HOUSE Snaps Back Into Place
          </h2>
        </div>
      </div>
    );
  }

  // TAKEN_OVER state
  const handleManualRescueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (touchCode.trim().toUpperCase() === 'HOUSE') {
      setTouchCode('');
      rescueFromTakeover();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="takeover-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-takeover)',
        background: 'rgba(14, 3, 7, 0.86)',
        backdropFilter: 'blur(5px)',
        display: 'grid',
        placeItems: 'center',
        padding: '1rem',
      }}
    >
      <div
        className="animate-fade-up"
        style={{
          width: '100%',
          maxWidth: '760px',
          borderRadius: '14px',
          background: 'linear-gradient(155deg, #2b090e 0%, #100406 100%)',
          border: '2px solid #b91c2c',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.85)',
          padding: 'clamp(1.25rem, 3.5vw, 2.25rem)',
          color: '#fef2f2',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <span
            className="mono"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              color: '#fca5a5',
              textTransform: 'uppercase',
            }}
          >
            HOSTILE TAKEOVER · {RIVAL_BRAND.name}
          </span>
          <span
            className="mono"
            style={{
              fontSize: '0.72rem',
              padding: '0.2rem 0.6rem',
              borderRadius: '999px',
              background: 'rgba(185, 28, 44, 0.3)',
              border: '1px solid #ef4444',
              color: '#fecaca',
            }}
          >
            DATA &amp; CHIPS SAFE
          </span>
        </div>

        <h2
          id="takeover-title"
          className="font-display"
          style={{
            fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
            lineHeight: 1.05,
            color: '#fde68a',
          }}
        >
          DON&apos;T WORRY, WE FIXED IT.
        </h2>
        <p style={{ marginTop: '0.45rem', color: '#fecaca', fontSize: '0.96rem' }}>
          “Why bother with charming jester nonsense when you can enjoy{' '}
          <strong>{RIVAL_BRAND.alias}</strong>’s patented 400% Diamond Markup?”
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
            marginTop: '1.35rem',
            alignItems: 'center',
          }}
        >
          {/* The Boss */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.9rem',
              borderRadius: '10px',
              background: 'rgba(0, 0, 0, 0.35)',
              border: '1px solid rgba(228, 184, 87, 0.35)',
            }}
          >
            <BossAvatar expression="SMUG" era={era} size="md" />
            <div>
              <p className="mono" style={{ fontSize: '0.72rem', color: '#e4b857' }}>
                {RIVAL_BRAND.alias.toUpperCase()}
              </p>
              <p style={{ fontSize: '0.88rem', marginTop: '0.25rem' }}>
                “Your little purple jester is locked up. Nobody remembers the original name anyway.”
              </p>
            </div>
          </div>

          {/* Trapped Violet */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.9rem',
              borderRadius: '10px',
              background: 'rgba(18, 8, 28, 0.65)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
            }}
          >
            <VioletAvatar expression="SCARED" era={era} size="md" caged />
            <div>
              <p className="mono" style={{ fontSize: '0.72rem', color: '#fca5a5' }}>
                VIOLET · TRAPPED
              </p>
              <p style={{ fontSize: '0.88rem', marginTop: '0.25rem' }}>
                “Help! Type our true 5-letter casino name (<strong>H-O-U-S-E</strong>) on your keyboard to shatter the cage!”
              </p>
            </div>
          </div>
        </div>

        {/* Keyboard hint + touch-friendly override */}
        <div
          style={{
            marginTop: '1.25rem',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(254, 202, 202, 0.2)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
          }}
        >
          <p className="mono" style={{ fontSize: '0.78rem', color: '#fde68a' }}>
            <KeyRound size={14} style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }} />
            Secret Rescue: Type <strong>HOUSE</strong> anywhere on desktop keyboard
          </p>

          <form
            onSubmit={handleManualRescueSubmit}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <label htmlFor="takeover-rescue-input" className="mono" style={{ fontSize: '0.72rem', color: '#fecaca' }}>
              Mobile / Touch override:
            </label>
            <input
              id="takeover-rescue-input"
              type="text"
              value={touchCode}
              onChange={(e) => {
                const v = e.target.value;
                setTouchCode(v);
                if (v.trim().toUpperCase() === 'HOUSE') {
                  setTouchCode('');
                  rescueFromTakeover();
                }
              }}
              placeholder="Type HOUSE"
              autoComplete="off"
              style={{
                width: '125px',
                padding: '0.45rem 0.65rem',
                borderRadius: '6px',
                border: '1px solid #fde68a',
                background: '#160508',
                color: '#fef2f2',
                fontSize: '0.82rem',
              }}
            />
          </form>
        </div>
      </div>
    </div>
  );
};
