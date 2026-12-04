import React from 'react';
import { Award, ShieldAlert } from 'lucide-react';
import { getVioletAsset, VIOLET_IDENTITY } from '../data/mascotConfig';
import { EraId, VioletExpression } from '../types/domain';

interface VioletAvatarProps {
  expression: VioletExpression;
  era: EraId;
  size?: 'sm' | 'md' | 'lg';
  hiredReward?: boolean;
  caged?: boolean;
  transitionKey?: number;
  showMoodBadge?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 74,
  md: 112,
  lg: 156,
};

export const VioletAvatar: React.FC<VioletAvatarProps> = ({
  expression,
  era,
  size = 'md',
  hiredReward = false,
  caged = false,
  transitionKey = 0,
  showMoodBadge = true,
  className = '',
}) => {
  const px = SIZE_MAP[size];
  const src = getVioletAsset(expression, era);

  const borderColor =
    expression === 'SMUG'
      ? '#f3cc73'
      : expression === 'SCARED' || expression === 'PANICKING'
      ? '#ef5350'
      : expression === 'ANNOYED'
      ? '#d97706'
      : expression === 'SECURITY'
      ? '#38bdf8'
      : 'var(--border-strong)';

  return (
    <div
      key={transitionKey}
      className={`violet-avatar-wrap animate-mood-pop ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.35rem',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: px,
          height: px,
          borderRadius: era === '1999' ? '4px' : '14px',
          border: `2px solid ${borderColor}`,
          overflow: 'hidden',
          position: 'relative',
          background: '#1b0b2e',
          boxShadow:
            expression === 'SMUG'
              ? '0 0 20px rgba(243, 204, 115, 0.38)'
              : '0 8px 24px rgba(0, 0, 0, 0.55)',
          transition: 'border-color 240ms ease, box-shadow 240ms ease',
        }}
      >
        <img
          src={src}
          alt={`${VIOLET_IDENTITY.name} looking ${expression.toLowerCase()}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            imageRendering: era === '1999' ? 'pixelated' : 'auto',
            filter:
              expression === 'PANICKING'
                ? 'contrast(1.12) saturate(1.15)'
                : expression === 'SAD'
                ? 'saturate(0.75) brightness(0.9)'
                : 'none',
          }}
        />

        {/* Nervous / Panicking sweat drop indicator */}
        {(expression === 'NERVOUS' || expression === 'PANICKING') && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 6,
              right: 8,
              width: 10,
              height: 14,
              borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
              background: 'linear-gradient(180deg, #bae6fd, #38bdf8)',
              boxShadow: '0 0 6px rgba(56, 189, 248, 0.7)',
            }}
          />
        )}

        {/* Bouncer Security visor/badge overlay */}
        {expression === 'SECURITY' && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 5,
              left: 5,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '2px 6px',
              borderRadius: '999px',
              background: 'rgba(15, 23, 42, 0.88)',
              border: '1px solid #38bdf8',
              color: '#bae6fd',
              fontSize: '0.6rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
            }}
          >
            <ShieldAlert size={10} />
            DOOR
          </div>
        )}

        {/* Takeover Cage Bars overlay */}
        {caged && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(18, 8, 12, 0.82) 0px, rgba(18, 8, 12, 0.82) 5px, transparent 5px, transparent 22px)',
              border: '3px solid #b91c2c',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Employee of the Month / CEO Gold Ribbon */}
        {hiredReward && !caged && (
          <div
            title={VIOLET_IDENTITY.rewardTitle}
            style={{
              position: 'absolute',
              bottom: 4,
              right: 4,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '2px 6px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #f3cc73, #b8862d)',
              color: '#1b0b2e',
              fontSize: '0.58rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              boxShadow: '0 2px 8px rgba(0,0,0,0.6)',
            }}
          >
            <Award size={10} />
            CEO
          </div>
        )}
      </div>

      {showMoodBadge && (
        <span
          className="mono"
          style={{
            fontSize: '0.66rem',
            letterSpacing: '0.1em',
            padding: '0.14rem 0.55rem',
            borderRadius: '999px',
            background: 'rgba(14, 8, 22, 0.9)',
            border: `1px solid ${borderColor}`,
            color: 'var(--gold-sheen)',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {expression}
        </span>
      )}
    </div>
  );
};
