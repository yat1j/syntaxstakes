import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ChevronRight, Lock, Users } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import { CasinoTable } from '../types/domain';

interface TableCardProps {
  table: CasinoTable;
}

export const TableCard: React.FC<TableCardProps> = ({ table }) => {
  const navigate = useNavigate();
  const { player, enterGuestDemo, pushPulseEvent, triggerInteractionComment } = useHouse();
  const [showRules, setShowRules] = useState(false);

  const canJoin = table.status === 'OPEN' && table.playable && table.occupancy < table.capacity;
  const occupancyPct = Math.round((table.occupancy / table.capacity) * 100);

  const statusClass =
    table.status === 'OPEN'
      ? 'status-pill--open'
      : table.status === 'FULL'
      ? 'status-pill--full'
      : 'status-pill--closed';

  const handleJoin = () => {
    if (!canJoin) return;
    if (!player) {
      enterGuestDemo();
    }
    pushPulseEvent({
      type: 'table_joined',
      message: `${player?.username ?? 'fest_guest'} entered ${table.name}`,
      detail: `${table.subtitle} · ${table.minBet}–${table.maxBet} chips`,
      isSimulated: false,
    });
    navigate(table.route);
  };

  return (
    <article
      className="editorial-card"
      style={{
        padding: '1.35rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '1rem',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            marginBottom: '0.75rem',
          }}
        >
          <span className={`status-pill ${statusClass}`}>{table.status}</span>
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--gold-muted)' }}>
            {table.tag}
          </span>
        </div>

        {/* Visual motif header */}
        <div
          onMouseEnter={() => triggerInteractionComment('imageHover')}
          style={{
            height: '86px',
            borderRadius: '8px',
            marginBottom: '0.9rem',
            border: '1px solid var(--border-subtle)',
            background:
              table.gameType === 'roulette'
                ? 'radial-gradient(circle at 25% 50%, rgba(147, 29, 45, 0.55), rgba(16, 8, 26, 0.9))'
                : table.gameType === 'blackjack'
                ? 'radial-gradient(circle at 75% 50%, rgba(20, 62, 46, 0.65), rgba(16, 8, 26, 0.9))'
                : 'radial-gradient(circle at 50% 50%, rgba(92, 38, 133, 0.42), rgba(14, 8, 20, 0.95))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingInline: '1.1rem',
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--stone)', textTransform: 'uppercase' }}>
              {table.subtitle}
            </div>
            <h3 className="font-display" style={{ fontSize: '1.6rem', lineHeight: 1.05, marginTop: '0.15rem' }}>
              {table.name}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="font-display"
            style={{ fontSize: '2.2rem', color: 'var(--gold-muted)', opacity: 0.85 }}
          >
            {table.gameType === 'roulette'
              ? '◎'
              : table.gameType === 'blackjack'
              ? 'A♠'
              : table.gameType === 'poker'
              ? '♦'
              : '♣'}
          </span>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--stone)' }}>{table.description}</p>

        {/* Occupancy & Limits */}
        <div
          style={{
            marginTop: '0.9rem',
            padding: '0.7rem 0.8rem',
            borderRadius: '8px',
            background: 'rgba(0,0,0,0.28)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.76rem',
            }}
          >
            <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--ivory)' }}>
              <Users size={13} color="var(--gold-muted)" />
              Seats: {table.occupancy}/{table.capacity}
            </span>
            <span className="mono" style={{ color: 'var(--gold-muted)' }}>
              {table.minBet}–{table.maxBet} chips
            </span>
          </div>
          <div
            aria-hidden="true"
            style={{
              marginTop: '0.45rem',
              height: '5px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${occupancyPct}%`,
                height: '100%',
                background:
                  table.status === 'FULL'
                    ? '#d69842'
                    : table.status === 'CLOSED'
                    ? '#c24b4b'
                    : '#45a375',
              }}
            />
          </div>
        </div>

        {showRules && (
          <div
            style={{
              marginTop: '0.8rem',
              padding: '0.75rem',
              borderRadius: '8px',
              background: 'rgba(10, 5, 16, 0.72)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--gold-muted)', marginBottom: '0.35rem' }}>
              HOUSE TABLE RULES
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--ivory)', display: 'grid', gap: '0.25rem' }}>
              {table.rules.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setShowRules((v) => !v)}
          style={{ padding: '0.58rem 0.9rem', fontSize: '0.74rem' }}
        >
          <BookOpen size={14} />
          {showRules ? 'Hide Rules' : 'Rules'}
        </button>

        {canJoin ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleJoin}
            style={{ flex: 1, padding: '0.58rem 1rem', fontSize: '0.76rem' }}
          >
            Join Table
            <ChevronRight size={15} />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-ghost"
            disabled
            style={{ flex: 1, padding: '0.58rem 1rem', fontSize: '0.74rem' }}
          >
            <Lock size={14} />
            {table.status === 'FULL' ? 'Table Full' : 'Table Closed'}
          </button>
        )}
      </div>
    </article>
  );
};
