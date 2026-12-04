import React from 'react';
import { Activity, Award, CircleDot, Flame, ShieldAlert, Users } from 'lucide-react';
import { IS_BACKEND_CONFIGURED } from '../services/houseService';
import { PulseEvent, PulseEventType } from '../types/domain';

interface HousePulseFeedProps {
  events: PulseEvent[];
  limit?: number;
  compact?: boolean;
}

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 15) return 'just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  return `${hr}h ago`;
}

function getEventIcon(type: PulseEventType) {
  switch (type) {
    case 'table_joined':
    case 'table_reopened':
      return <Users size={15} color="#6bd49f" />;
    case 'table_full':
      return <Flame size={15} color="#f0b35e" />;
    case 'roulette_round':
    case 'blackjack_round':
      return <CircleDot size={15} color="var(--gold-muted)" />;
    case 'achievement':
      return <Award size={15} color="#fde047" />;
    case 'takeover':
      return <ShieldAlert size={15} color="#fca5a5" />;
    default:
      return <Activity size={15} color="var(--gold-muted)" />;
  }
}

export const HousePulseFeed: React.FC<HousePulseFeedProps> = ({
  events,
  limit,
  compact = false,
}) => {
  const visible = limit ? events.slice(0, limit) : events;

  return (
    <div className="editorial-card" style={{ padding: compact ? '1.1rem' : '1.4rem' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '0.9rem',
        }}
      >
        <div>
          <span className="eyebrow">HOUSE PULSE</span>
          <h3 className="font-display" style={{ fontSize: compact ? '1.35rem' : '1.65rem', marginTop: '0.15rem' }}>
            Floor Activity Ledger
          </h3>
        </div>
        <span
          className="mono"
          style={{
            fontSize: '0.68rem',
            padding: '0.2rem 0.55rem',
            borderRadius: '999px',
            border: '1px solid var(--border-subtle)',
            color: 'var(--stone)',
          }}
        >
          {IS_BACKEND_CONFIGURED ? 'REALTIME CONNECTED' : 'LOCAL DEMO MODE · IN-APP EVENTS'}
        </span>
      </div>

      {visible.length === 0 ? (
        <p style={{ color: 'var(--stone)', fontSize: '0.9rem' }}>
          No floor activity recorded yet. Join a table or spin the Crimson Wheel to generate live local events.
        </p>
      ) : (
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'grid',
            gap: '0.6rem',
          }}
        >
          {visible.map((ev) => (
            <li
              key={ev.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '0.75rem',
                padding: '0.65rem 0.8rem',
                borderRadius: '8px',
                background: 'rgba(10, 5, 16, 0.45)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <span style={{ marginTop: '3px', flexShrink: 0 }}>{getEventIcon(ev.type)}</span>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--ivory)' }}>
                    {ev.message}
                  </div>
                  {ev.detail && (
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--stone)', marginTop: '0.15rem' }}>
                      {ev.detail}
                    </div>
                  )}
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--gold-muted)' }}>
                  {formatRelativeTime(ev.timestamp)}
                </div>
                {ev.isSimulated && (
                  <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--stone-dim)' }}>
                    DEMO SEED
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
