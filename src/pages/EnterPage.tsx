import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Coins, LogOut, Sparkles, UserPlus } from 'lucide-react';
import { VioletAvatar } from '../components/VioletAvatar';
import { useHouse } from '../context/HouseContext';
import { STARTING_CHIPS, validateRegistrationInput } from '../services/houseService';

export const EnterPage: React.FC = () => {
  const navigate = useNavigate();
  const { era, player, registerPlayer, enterGuestDemo, signOut, activeExpression, addToast } = useHouse();

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [errors, setErrors] = useState<{ displayName?: string; username?: string; form?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const check = validateRegistrationInput(displayName, username);
    if (!check.valid) {
      setErrors({
        displayName: check.displayNameError,
        username: check.usernameError,
      });
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const { player: created, grantedStarter } = await registerPlayer(displayName, username);
      const msg = grantedStarter
        ? `Welcome, ${created.displayName}! Granted ${STARTING_CHIPS.toLocaleString()} virtual starter chips.`
        : `Welcome back, ${created.displayName}! Restored your confirmed balance of ${created.chips.toLocaleString()} virtual chips (starter bonus already claimed).`;
      setSuccessMsg(msg);
      addToast({
        kind: 'success',
        title: grantedStarter ? 'Player Registered' : 'Session Restored',
        description: msg,
      });
    } catch {
      setErrors({ form: 'Could not complete registration. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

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
        <section className="editorial-card" style={{ padding: 'clamp(1.35rem, 3.5vw, 2.2rem)' }}>
          <span className="eyebrow">PLAYER ENTRY · LOCAL DEMO MODE</span>
          <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 2.7rem)', marginTop: '0.3rem' }}>
            {player ? 'Your Guest Pass Is Active' : 'Claim Your Seat at THE HOUSE'}
          </h1>
          <p style={{ color: 'var(--stone)', fontSize: '0.94rem', marginTop: '0.45rem' }}>
            Each unique username receives a one-time grant of{' '}
            <strong style={{ color: 'var(--gold-sheen)' }}>{STARTING_CHIPS.toLocaleString()} virtual chips</strong>.
            Refreshing or signing back in preserves your confirmed balance without awarding duplicate starter chips.
          </p>

          {player && (
            <div
              style={{
                marginTop: '1.25rem',
                padding: '1rem',
                borderRadius: '10px',
                background: 'rgba(69, 163, 117, 0.1)',
                border: '1px solid rgba(107, 212, 159, 0.35)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{player.displayName}</div>
                  <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--stone)' }}>
                    @{player.username} · {player.chips.toLocaleString()} virtual chips
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <Link to="/casino" className="btn btn-primary" style={{ padding: '0.55rem 0.95rem', fontSize: '0.76rem' }}>
                    Go to Casino Floor
                  </Link>
                  <button
                    type="button"
                    onClick={signOut}
                    className="btn btn-ghost"
                    style={{ padding: '0.55rem 0.85rem', fontSize: '0.76rem' }}
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              style={{
                marginTop: '1.1rem',
                padding: '0.9rem 1rem',
                borderRadius: '8px',
                background: 'rgba(69, 163, 117, 0.14)',
                border: '1px solid #45a375',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem',
              }}
            >
              <CheckCircle2 size={18} color="#6bd49f" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: '0.9rem' }}>
                <div>{successMsg}</div>
                <button
                  type="button"
                  onClick={() => navigate('/casino')}
                  className="btn btn-brass"
                  style={{ marginTop: '0.65rem', padding: '0.45rem 0.9rem', fontSize: '0.74rem' }}
                >
                  Enter Casino Floor →
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate style={{ marginTop: '1.35rem', display: 'grid', gap: '1rem' }}>
            <div>
              <label htmlFor="reg-display" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Display Name
              </label>
              <input
                id="reg-display"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Ananya Verma"
                aria-invalid={Boolean(errors.displayName)}
                aria-describedby={errors.displayName ? 'reg-display-err' : undefined}
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '6px',
                  border: errors.displayName ? '1px solid #ef4444' : '1px solid var(--border-subtle)',
                  background: 'rgba(10, 5, 16, 0.65)',
                  color: 'var(--ivory)',
                }}
              />
              {errors.displayName && (
                <p id="reg-display-err" style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.3rem' }}>
                  {errors.displayName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="reg-username" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Unique Username
              </label>
              <input
                id="reg-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. ananya_77 (lowercase, 3–20 chars)"
                aria-invalid={Boolean(errors.username)}
                aria-describedby={errors.username ? 'reg-username-err' : undefined}
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '6px',
                  border: errors.username ? '1px solid #ef4444' : '1px solid var(--border-subtle)',
                  background: 'rgba(10, 5, 16, 0.65)',
                  color: 'var(--ivory)',
                }}
              />
              {errors.username && (
                <p id="reg-username-err" style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: '0.3rem' }}>
                  {errors.username}
                </p>
              )}
            </div>

            {errors.form && (
              <p role="alert" style={{ color: '#fca5a5', fontSize: '0.85rem' }}>
                {errors.form}
              </p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
              <button type="submit" className="btn btn-primary" disabled={submitting} style={{ flex: '1 1 200px' }}>
                <UserPlus size={15} />
                {submitting ? 'Registering…' : 'Register / Sign In'}
              </button>

              <button
                type="button"
                className="btn btn-brass"
                onClick={() => {
                  enterGuestDemo();
                  navigate('/casino');
                }}
              >
                <Sparkles size={15} />
                Quick Guest Demo
              </button>
            </div>
          </form>
        </section>

        <aside className="editorial-card" style={{ padding: '1.5rem', display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <VioletAvatar expression={activeExpression} era={era} size="md" />
            <div>
              <span className="eyebrow">CHIPS &amp; LEDGER</span>
              <h2 className="font-display" style={{ fontSize: '1.65rem', marginTop: '0.2rem' }}>
                Virtual Stakes Policy
              </h2>
            </div>
          </div>

          <ul style={{ margin: 0, paddingLeft: '1.15rem', color: 'var(--stone)', fontSize: '0.9rem', display: 'grid', gap: '0.5rem' }}>
            <li>
              <strong style={{ color: 'var(--ivory)' }}>One-time starter grant:</strong> Claimed usernames are logged so refreshing never mints extra chips.
            </li>
            <li>
              <strong style={{ color: 'var(--ivory)' }}>Local demo storage:</strong> Accounts and transactions persist in this browser only; no cross-device sync is claimed.
            </li>
            <li>
              <strong style={{ color: 'var(--ivory)' }}>Zero real money:</strong> Virtual chips have no monetary value—no deposits, payments, or cash-outs exist.
            </li>
          </ul>

          <div
            style={{
              padding: '0.85rem',
              borderRadius: '8px',
              background: 'rgba(201, 164, 92, 0.1)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
            }}
          >
            <Coins size={18} color="var(--gold-muted)" />
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--gold-sheen)' }}>
              STARTING GRANT: {STARTING_CHIPS.toLocaleString()} VIRTUAL CHIPS
            </span>
          </div>
        </aside>
      </div>
    </main>
  );
};
