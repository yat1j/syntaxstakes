import React from 'react';
import { useHouse } from '../context/HouseContext';
import { EraId } from '../types/domain';

interface EraOption {
  id: EraId;
  label: string;
  isNowButton?: boolean;
}

const ERA_OPTIONS: EraOption[] = [
  { id: '1999', label: '1999' },
  { id: '2010', label: '2010' },
  { id: '2077', label: '2077' },
  { id: '2077', label: 'NOW', isNowButton: true },
];

export const EraSelector: React.FC = () => {
  const { era, setEra } = useHouse();

  return (
    <div
      role="group"
      aria-label="Visual era timeline selector"
      data-no-ambient-click="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '2px',
        padding: era === '1999' ? '2px' : '3px',
        borderRadius: era === '1999' ? '0px' : '999px',
        background:
          era === '1999'
            ? '#c0b8c8'
            : era === '2010'
            ? 'linear-gradient(180deg, rgba(64, 34, 114, 0.95), rgba(28, 12, 56, 0.98))'
            : 'rgba(18, 10, 28, 0.85)',
        border:
          era === '1999'
            ? '2px outset #ffffff'
            : '1px solid var(--border-strong)',
        boxShadow:
          era === '2010'
            ? '0 4px 14px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.2)'
            : 'none',
      }}
    >
      {ERA_OPTIONS.map((opt) => {
        const isActive = opt.isNowButton ? era === '2077' : era === opt.id;
        return (
          <button
            key={opt.label}
            type="button"
            onClick={() => setEra(opt.id)}
            aria-pressed={isActive}
            className="mono"
            style={{
              padding: '0.26rem 0.58rem',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              borderRadius: era === '1999' ? '0px' : '999px',
              border: 'none',
              cursor: 'pointer',
              background: isActive
                ? era === '1999'
                  ? '#5c2685'
                  : 'linear-gradient(135deg, var(--brass), #9c742f)'
                : 'transparent',
              color: isActive
                ? era === '1999'
                  ? '#fff0bf'
                  : '#14091f'
                : era === '1999'
                ? '#1b1126'
                : 'var(--stone)',
              transition: 'background-color 180ms ease, color 180ms ease',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
