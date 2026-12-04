import React from 'react';
import { getBossAsset, RIVAL_BRAND } from '../data/interviewData';
import { BossExpression, EraId } from '../types/domain';

interface BossAvatarProps {
  expression: BossExpression;
  era: EraId;
  size?: 'md' | 'lg';
  fullFigure?: boolean;
}

export const BossAvatar: React.FC<BossAvatarProps> = ({
  expression,
  era,
  size = 'lg',
  fullFigure = false,
}) => {
  const px = size === 'lg' ? 156 : 112;
  const src = fullFigure
    ? era === '2077'
      ? '/assets/characters/boss-cyber-full.jpg'
      : '/assets/characters/boss-full.jpg'
    : getBossAsset(expression, era);

  const borderColor =
    expression === 'DEFEATED'
      ? '#64748b'
      : expression === 'SWEATING'
      ? '#f59e0b'
      : '#b91c2c';

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.38rem',
      }}
    >
      <div
        style={{
          width: px,
          height: fullFigure ? Math.round(px * 1.32) : px,
          borderRadius: era === '1999' ? '4px' : '14px',
          border: `2px solid ${borderColor}`,
          overflow: 'hidden',
          background: '#1a060a',
          boxShadow: '0 10px 28px rgba(185, 28, 44, 0.32)',
        }}
      >
        <img
          src={src}
          alt={`${RIVAL_BRAND.alias} (${RIVAL_BRAND.name}) — ${expression}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
      <span
        className="mono"
        style={{
          fontSize: '0.66rem',
          letterSpacing: '0.1em',
          padding: '0.15rem 0.6rem',
          borderRadius: '999px',
          background: 'rgba(43, 9, 14, 0.92)',
          border: `1px solid ${borderColor}`,
          color: '#fca5a5',
          textTransform: 'uppercase',
        }}
      >
        {expression}
      </span>
    </div>
  );
};
