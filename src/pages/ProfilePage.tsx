import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Coins, LogOut, Trophy } from 'lucide-react';
import { VioletAvatar } from '../components/VioletAvatar';
import { useHouse } from '../context/HouseContext';
import { VIOLET_IDENTITY } from '../data/mascotConfig';

export const ProfilePage: React.FC = () => {
  const { era, player, ledger, interviewRecord, activeExpression, signOut } = useHouse();

  if (!player) {
    return (
      <main className="container page-shell-main" style={{ paddingTop: '3rem' }}>
        <section className="editorial-card" style={{ padding: '2.2rem', maxWidth: '600px', marginInline: 'auto', textAlign: 'center' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>EMPTY PROFILE</span>
          <h1 className="font-display" style={{ fontSize: '2.2rem', marginTop: '0.35rem' }}>
            No Active Guest Pass
          </h1>
          <p style={{ color: 'var(--stone)', marginTop: '0.45rem' }}>
            Register a display name and unique username to receive your one-time 1,000 virtual chip stack and track your transaction ledger.
          </p>
          <Link to="/enter" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>
            Register / Sign In
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.75rem, 4vw, 3rem)' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}
      >
        <section className="editorial-card" style={{ padding: '1.6rem', display: 'grid', gap: '1.1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="eyebrow">PLAYER LEDGER · LOCAL DEMO</span>
              <h1 className="font-display" style={{ fontSize: '2.3rem', marginTop: '0.2rem' }}>
                {player.displayName}
              </h1>
              <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--stone)' }}>
                @{player.username}
              </div>
            </div>
            <button type="button" onClick={signOut} className="btn btn-ghost" style={{ padding: '0.45rem 0.85rem', fontSize: '0.75rem' }}>
              <LogOut size={14} />
              Sign Out
            </button>
          </div>

          <div
            style={{
              padding: '1rem',
              borderRadius: '10px',
              background: 'rgba(201, 164, 92, 0.12)',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--gold-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Coins size={16} />
              CONFIRMED BALANCE
            </span>
            <span className="mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--gold-sheen)' }}>
              {player.chips.toLocaleString()} chips
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem', textAlign: 'center' }}>
            <div className="editorial-card" style={{ padding: '0.75rem' }}>
              <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700 }}>{player.stats.gamesPlayed}</div>
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--stone)' }}>ROUNDS</div>
            </div>
            <div className="editorial-card" style={{ padding: '0.75rem' }}>
              <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700 }}>{player.stats.wins}</div>
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--stone)' }}>WINS</div>
            </div>
            <div className="editorial-card" style={{ padding: '0.75rem' }}>
              <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700 }}>{player.stats.biggestWin}</div>
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--stone)' }}>BEST WIN</div>
            </div>
          </div>

          {/* Achievements & Hire or Fire Reward */}
          <div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--gold-muted)', marginBottom: '0.5rem' }}>
              ACHIEVEMENTS &amp; HIRE OR FIRE RECORD
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              {interviewRecord.hired && (
                <span
                  className="mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.3rem 0.68rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, rgba(243, 204, 115, 0.25), rgba(184, 134, 45, 0.25))',
                    border: '1px solid #f3cc73',
                    color: '#fde68a',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                  }}
                >
                  <Award size={14} />
                  {VIOLET_IDENTITY.rewardTitle}
                </span>
              )}
              {player.achievements
                .filter((a) => a !== 'Employee of the Month')
                .map((ach) => (
                  <span
                    key={ach}
                    className="mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.3rem 0.65rem',
                      borderRadius: '999px',
                      border: '1px solid var(--border-strong)',
                      fontSize: '0.74rem',
                    }}
                  >
                    <Trophy size={13} color="var(--gold-muted)" />
                    {ach}
                  </span>
                ))}
              {!interviewRecord.hired && player.achievements.length === 0 && (
                <span style={{ fontSize: '0.85rem', color: 'var(--stone)' }}>
                  No badges yet—win a high-stakes round or defeat The Boss in Hire or Fire!
                </span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)' }}>
            <VioletAvatar expression={activeExpression} era={era} size="sm" hiredReward={interviewRecord.hired} />
            <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--stone)' }}>
              Interview Record: {interviewRecord.wins}W – {interviewRecord.losses}L · Best Witty Streak: {interviewRecord.bestWittyStreak}
            </div>
          </div>
        </section>

        {/* Chip Transaction Ledger */}
        <section className="editorial-card" style={{ padding: '1.6rem' }}>
          <span className="eyebrow">SINGLE-SOURCE LEDGER</span>
          <h2 className="font-display" style={{ fontSize: '1.75rem', marginTop: '0.2rem', marginBottom: '0.9rem' }}>
            Chip Activity History
          </h2>
          {ledger.length === 0 ? (
            <p style={{ color: 'var(--stone)', fontSize: '0.9rem' }}>
              No chip transactions yet. Play Roulette or Blackjack to record settlements.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '0.55rem', maxHeight: '420px', overflowY: 'auto' }}>
              {ledger.map((tx) => (
                <div
                  key={tx.id}
                  style={{
                    padding: '0.68rem 0.85rem',
                    borderRadius: '8px',
                    background: 'rgba(10, 5, 16, 0.5)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{tx.reason}</div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--stone)' }}>
                      {tx.source} · Balance: {tx.resultingBalance.toLocaleString()}
                    </div>
                  </div>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      color:
                        tx.signedAmount > 0
                          ? '#6bd49f'
                          : tx.signedAmount < 0
                          ? '#fca5a5'
                          : 'var(--stone)',
                    }}
                  >
                    {tx.signedAmount > 0 ? `+${tx.signedAmount}` : tx.signedAmount}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
