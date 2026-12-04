import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coins, Filter, Sparkles } from 'lucide-react';
import { TableCard } from '../components/TableCard';
import { useHouse } from '../context/HouseContext';
import { TableStatus } from '../types/domain';

export const CasinoFloorPage: React.FC = () => {
  const { tables, player, enterGuestDemo } = useHouse();
  const [filter, setFilter] = useState<'ALL' | TableStatus>('ALL');

  const visibleTables = filter === 'ALL' ? tables : tables.filter((t) => t.status === filter);

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.75rem, 4vw, 3rem)' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <span className="eyebrow">THE CASINO FLOOR</span>
          <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', marginTop: '0.2rem' }}>
            Tables &amp; Parlours
          </h1>
          <p style={{ color: 'var(--stone)', fontSize: '0.95rem', marginTop: '0.35rem', maxWidth: '58ch' }}>
            Availability derives directly from floor state. Open tables launch interactive play-money rooms; Full and Closed tables enforce the velvet rope.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
          {player ? (
            <div
              className="editorial-card"
              style={{
                padding: '0.55rem 0.95rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
              }}
            >
              <Coins size={16} color="var(--gold-muted)" />
              <span className="mono" style={{ fontWeight: 700, color: 'var(--gold-sheen)' }}>
                {player.chips.toLocaleString()} chips
              </span>
            </div>
          ) : (
            <button type="button" onClick={enterGuestDemo} className="btn btn-primary">
              <Sparkles size={15} />
              Enter as Guest (1,000 Chips)
            </button>
          )}
          <Link to="/enter" className="btn btn-ghost" style={{ padding: '0.55rem 0.9rem', fontSize: '0.76rem' }}>
            {player ? 'Switch Account' : 'Register Username'}
          </Link>
        </div>
      </div>

      {/* Filter bar */}
      <div
        role="group"
        aria-label="Filter tables by status"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1.35rem',
        }}
      >
        <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--stone)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginRight: '0.35rem' }}>
          <Filter size={13} />
          STATUS:
        </span>
        {(['ALL', 'OPEN', 'FULL', 'CLOSED'] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            aria-pressed={filter === status}
            className={filter === status ? 'btn btn-brass' : 'btn btn-ghost'}
            style={{ padding: '0.38rem 0.8rem', fontSize: '0.72rem' }}
          >
            {status}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.2rem',
        }}
      >
        {visibleTables.map((table) => (
          <TableCard key={table.id} table={table} />
        ))}
      </div>
    </main>
  );
};
