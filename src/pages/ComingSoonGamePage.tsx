import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import { GameType } from '../types/domain';

interface ComingSoonGamePageProps {
  gameType: Extract<GameType, 'poker' | 'baccarat'>;
}

export const ComingSoonGamePage: React.FC<ComingSoonGamePageProps> = ({ gameType }) => {
  const { tables } = useHouse();
  const table = tables.find((t) => t.gameType === gameType) ?? tables[2];

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.75rem, 4vw, 3rem)' }}>
      <Link to="/casino" className="btn btn-ghost" style={{ padding: '0.45rem 0.85rem', fontSize: '0.74rem', marginBottom: '1.1rem' }}>
        <ArrowLeft size={14} />
        Back to Casino Floor
      </Link>

      <section className="editorial-card" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', maxWidth: '720px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <span className="eyebrow">{table.subtitle}</span>
          <span className={`status-pill ${table.status === 'FULL' ? 'status-pill--full' : 'status-pill--closed'}`}>
            {table.status} · {table.occupancy}/{table.capacity}
          </span>
        </div>

        <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginTop: '0.4rem' }}>
          {table.name}
        </h1>
        <p style={{ color: 'var(--stone)', marginTop: '0.5rem' }}>{table.description}</p>

        <div
          style={{
            marginTop: '1.25rem',
            padding: '1rem',
            borderRadius: '10px',
            background: 'rgba(10, 5, 16, 0.55)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-muted)', marginBottom: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Lock size={14} />
            COMING SOON · TABLE CURRENTLY UNAVAILABLE
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--stone)', fontSize: '0.88rem', display: 'grid', gap: '0.3rem' }}>
            {table.rules.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.35rem' }}>
          <Link to="/games/roulette" className="btn btn-primary">
            Play The Crimson Wheel (Roulette)
          </Link>
          <Link to="/games/blackjack" className="btn btn-brass">
            Play Velvet 21 (Blackjack)
          </Link>
        </div>
      </section>
    </main>
  );
};
