import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, RefreshCw, Trophy } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import { houseService, IS_BACKEND_CONFIGURED } from '../services/houseService';

export const LeaderboardPage: React.FC = () => {
  const { player, refreshData } = useHouse();
  const [includeDemoRivals, setIncludeDemoRivals] = useState(true);
  const [loading, setLoading] = useState(false);

  const entries = useMemo(() => {
    // Re-read whenever player or toggle changes so standings stay 100% synced
    return houseService.getLeaderboard({ includeDemoRivals });
  }, [player, includeDemoRivals]);

  const currentPlayerEntry = entries.find((e) => e.isCurrentPlayer);
  const topThree = entries.slice(0, 3);

  const handleRefresh = () => {
    setLoading(true);
    window.setTimeout(() => {
      refreshData();
      setLoading(false);
    }, 220);
  };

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
          <span className="eyebrow">
            {IS_BACKEND_CONFIGURED ? 'CONFIRMED STANDINGS' : 'LOCAL DEMO MODE · CONFIRMED LEDGER'}
          </span>
          <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', marginTop: '0.2rem' }}>
            THE HOUSE Leaderboard
          </h1>
          <p style={{ color: 'var(--stone)', fontSize: '0.94rem', marginTop: '0.35rem', maxWidth: '58ch' }}>
            Ranked descending by confirmed virtual-chip balance. Registered players share the same single source of truth as the navbar wallet; demo rival accounts are explicitly labeled.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
          <button
            type="button"
            onClick={() => setIncludeDemoRivals((v) => !v)}
            className="btn btn-ghost"
            style={{ padding: '0.5rem 0.85rem', fontSize: '0.74rem' }}
          >
            {includeDemoRivals ? 'Hide Demo Rivals' : 'Show Demo Rivals'}
          </button>
          <button
            type="button"
            onClick={handleRefresh}
            className="btn btn-brass"
            disabled={loading}
            style={{ padding: '0.5rem 0.85rem', fontSize: '0.74rem' }}
          >
            <RefreshCw size={14} />
            {loading ? 'Syncing…' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Current player rank banner */}
      {player ? (
        <div
          className="editorial-card"
          style={{
            padding: '1rem 1.25rem',
            marginBottom: '1.5rem',
            borderColor: 'var(--gold-muted)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Trophy size={20} color="var(--gold-muted)" />
            <div>
              <div style={{ fontWeight: 700 }}>
                Your Position: {currentPlayerEntry ? `#${currentPlayerEntry.rank}` : 'Unranked'}
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--stone)' }}>
                {player.displayName} (@{player.username})
              </div>
            </div>
          </div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gold-sheen)' }}>
            {player.chips.toLocaleString()} virtual chips
          </div>
        </div>
      ) : (
        <div
          className="editorial-card"
          style={{
            padding: '1rem 1.25rem',
            marginBottom: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <span style={{ color: 'var(--stone)' }}>
            Sign in or enter as a guest to claim 1,000 starter chips and appear on the board.
          </span>
          <Link to="/enter" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.76rem' }}>
            Enter THE HOUSE
          </Link>
        </div>
      )}

      {loading ? (
        <div className="editorial-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--stone)' }}>
          Updating standings from confirmed chip ledger…
        </div>
      ) : entries.length === 0 ? (
        <div className="editorial-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2 className="font-display" style={{ fontSize: '1.65rem' }}>No Players Ranked Yet</h2>
          <p style={{ color: 'var(--stone)', marginTop: '0.35rem' }}>
            Register a username or turn Demo Rivals back on to view standings.
          </p>
          <Link to="/enter" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Register Player
          </Link>
        </div>
      ) : (
        <>
          {/* Top-Three Podium */}
          <section
            aria-label="Top three chip holders"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            {topThree.map((entry) => (
              <article
                key={entry.id}
                className="editorial-card"
                style={{
                  padding: '1.25rem',
                  borderColor:
                    entry.rank === 1
                      ? '#f3cc73'
                      : entry.isCurrentPlayer
                      ? 'var(--gold-muted)'
                      : 'var(--border-subtle)',
                  background:
                    entry.rank === 1
                      ? 'linear-gradient(155deg, rgba(84, 48, 22, 0.55), rgba(18, 9, 28, 0.96))'
                      : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gold-sheen)' }}>
                    RANK #{entry.rank}
                  </span>
                  {entry.rank === 1 && <Crown size={18} color="#f3cc73" />}
                </div>
                <h2 className="font-display" style={{ fontSize: '1.65rem', marginTop: '0.45rem' }}>
                  {entry.displayName}
                </h2>
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--stone)' }}>
                  @{entry.username} {entry.isDemoSeed ? '· Demo Seed' : '· Live Player'}
                </div>
                <div className="mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--gold-muted)', marginTop: '0.7rem' }}>
                  {entry.chips.toLocaleString()} chips
                </div>
              </article>
            ))}
          </section>

          {/* Full Table */}
          <div className="editorial-card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="mono" style={{ padding: '0.85rem 1rem', fontSize: '0.72rem', color: 'var(--gold-muted)' }}>RANK</th>
                  <th className="mono" style={{ padding: '0.85rem 1rem', fontSize: '0.72rem', color: 'var(--gold-muted)' }}>PLAYER</th>
                  <th className="mono" style={{ padding: '0.85rem 1rem', fontSize: '0.72rem', color: 'var(--gold-muted)' }}>SOURCE</th>
                  <th className="mono" style={{ padding: '0.85rem 1rem', fontSize: '0.72rem', color: 'var(--gold-muted)', textAlign: 'right' }}>VIRTUAL CHIPS</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr
                    key={entry.id}
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.05)',
                      background: entry.isCurrentPlayer ? 'rgba(201, 164, 92, 0.14)' : 'transparent',
                    }}
                  >
                    <td className="mono" style={{ padding: '0.8rem 1rem', fontWeight: 700, color: 'var(--gold-sheen)' }}>
                      #{entry.rank}
                    </td>
                    <td style={{ padding: '0.8rem 1rem' }}>
                      <div style={{ fontWeight: 600 }}>
                        {entry.displayName}{' '}
                        {entry.isCurrentPlayer && (
                          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--gold-muted)' }}>
                            (YOU)
                          </span>
                        )}
                      </div>
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--stone)' }}>
                        @{entry.username}
                      </div>
                    </td>
                    <td className="mono" style={{ padding: '0.8rem 1rem', fontSize: '0.74rem', color: 'var(--stone)' }}>
                      {entry.isDemoSeed ? 'Demo Seed' : 'Local Registered'}
                    </td>
                    <td className="mono" style={{ padding: '0.8rem 1rem', textAlign: 'right', fontWeight: 700, color: 'var(--gold-sheen)' }}>
                      {entry.chips.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
};
