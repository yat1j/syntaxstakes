import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flame, MessageSquareWarning, ShieldCheck } from 'lucide-react';
import { EraHeroMedia } from '../components/EraHeroMedia';
import { HousePulseFeed } from '../components/HousePulseFeed';
import { RunawayEnterButton } from '../components/RunawayEnterButton';
import { TableCard } from '../components/TableCard';
import { useHouse } from '../context/HouseContext';

export const LandingPage: React.FC = () => {
  const { era, tables, leaderboard, pulseEvents, triggerInteractionComment } = useHouse();

  const eraTag =
    era === '1999'
      ? 'Visitor #000042 · Best viewed in Netscape'
      : era === '2010'
      ? 'Web 2.0 BETA! · Glossy Violet Edition'
      : 'SYNTAX & STAKES 2.0 · NOW';

  return (
    <div className="page-shell-main">
      {/* =================================================================
          HERO SECTION — SAME CONTENT GEOMETRY ACROSS 1999 / 2010 / 2077
         ================================================================= */}
      <section
        style={{
          position: 'relative',
          minHeight: 'clamp(520px, 76vh, 690px)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {era === '2077' && <EraHeroMedia era="2077" mode="backdrop" />}

        <div
          className="container"
          style={{
            position: 'relative',
            zIndex: 2,
            paddingBlock: 'clamp(2.5rem, 5vw, 4rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: 'clamp(1.5rem, 4vw, 3rem)',
            alignItems: 'center',
          }}
        >
          {/* Left Content Anchor (identical placement across all 3 eras) */}
          <div style={{ maxWidth: '560px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.6rem',
                minHeight: '28px',
                marginBottom: '0.9rem',
              }}
            >
              <span className="eyebrow">VIRTUAL CHIPS ONLY</span>
              <span
                className="mono"
                style={{
                  fontSize: '0.68rem',
                  padding: '0.18rem 0.55rem',
                  borderRadius: era === '1999' ? '0px' : '999px',
                  border: '1px solid var(--border-strong)',
                  background:
                    era === '2010'
                      ? 'linear-gradient(135deg, #f3cc73, #c98c24)'
                      : 'rgba(18, 9, 28, 0.78)',
                  color: era === '2010' ? '#1c0b33' : 'var(--gold-sheen)',
                  fontWeight: 700,
                }}
              >
                {eraTag}
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.85rem, 6.2vw, 4.75rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.02em',
                color: 'var(--ivory)',
                textShadow:
                  era === '2010'
                    ? '0 4px 20px rgba(124, 42, 232, 0.7)'
                    : '0 6px 28px rgba(0, 0, 0, 0.75)',
              }}
            >
              THE HOUSE.
            </h1>

            <p
              className="font-display"
              style={{
                fontSize: 'clamp(1.25rem, 2.3vw, 1.65rem)',
                fontStyle: 'italic',
                color: 'var(--gold-muted)',
                marginTop: '0.55rem',
              }}
            >
              Your night. Your table. Your move.
            </p>

            <p
              style={{
                marginTop: '0.85rem',
                color: 'var(--stone)',
                fontSize: '0.98rem',
                maxWidth: '48ch',
              }}
            >
              Step into Syntax &amp; Stakes 2.0—a play-money college festival casino built with tactile tables, honest virtual-chip ledgers, and live floor commentary from Violet Jester.
            </p>

            {/* Primary Runaway CTA + Secondary Rankings Link */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1rem',
                marginTop: '1.65rem',
              }}
            >
              <RunawayEnterButton />
              <Link
                to="/leaderboard"
                className="btn btn-ghost"
                style={{ fontSize: '0.8rem' }}
              >
                VIEW THE RANKINGS
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right Visual Anchor: Hands-opening segment in 1999 & 2010; clean framing spotlight in 2077 */}
          <div
            onMouseEnter={() => triggerInteractionComment('imageHover')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              alignItems: 'stretch',
            }}
          >
            {era !== '2077' ? (
              <EraHeroMedia era={era} mode="framed" />
            ) : (
              <div
                className="editorial-card"
                style={{
                  padding: '1.35rem',
                  background: 'rgba(15, 8, 24, 0.72)',
                  backdropFilter: 'blur(8px)',
                  borderColor: 'var(--border-strong)',
                  minHeight: '280px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <span className="eyebrow">2077 · NOW</span>
                  <h2 className="font-display" style={{ fontSize: '2rem', marginTop: '0.35rem' }}>
                    Three Eras. One Floor.
                  </h2>
                  <p style={{ color: 'var(--stone)', fontSize: '0.9rem', marginTop: '0.45rem' }}>
                    Toggle 1999, 2010, and 2077 in the header at any time—the floor layout, your virtual chip balance, and active game state stay rock-solid.
                  </p>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.6rem',
                    marginTop: '1.25rem',
                  }}
                >
                  <Link to="/games/roulette" className="btn btn-brass" style={{ padding: '0.55rem 0.5rem', fontSize: '0.72rem' }}>
                    Roulette
                  </Link>
                  <Link to="/games/blackjack" className="btn btn-brass" style={{ padding: '0.55rem 0.5rem', fontSize: '0.72rem' }}>
                    Blackjack
                  </Link>
                  <Link to="/house-pulse" className="btn btn-brass" style={{ padding: '0.55rem 0.5rem', fontSize: '0.72rem' }}>
                    House Pulse
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          1. INTRODUCTION & QUICK FLOOR ACCESS
         ================================================================= */}
      <section className="container tk-target-2" style={{ paddingTop: 'clamp(2.25rem, 5vw, 3.5rem)' }}>
        <div
          className="editorial-card"
          style={{
            padding: 'clamp(1.25rem, 3vw, 2rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem',
            alignItems: 'center',
          }}
        >
          <div>
            <span className="eyebrow">THE CASINO EXPERIENCE</span>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', marginTop: '0.25rem' }}>
              Honest Play-Money Craft
            </h2>
            <p style={{ color: 'var(--stone)', fontSize: '0.94rem', marginTop: '0.4rem' }}>
              Register once to receive 1,000 starter virtual chips—never duplicated on refresh. Take a seat at open tables, settle rounds cleanly, and climb the festival leaderboard.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
            <Link to="/games/roulette" className="editorial-card" style={{ padding: '0.9rem', textAlign: 'center' }}>
              <div className="font-display" style={{ fontSize: '1.4rem', color: 'var(--gold-muted)' }}>◎</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: '0.2rem' }}>ROULETTE</div>
            </Link>
            <Link to="/games/blackjack" className="editorial-card" style={{ padding: '0.9rem', textAlign: 'center' }}>
              <div className="font-display" style={{ fontSize: '1.4rem', color: 'var(--gold-muted)' }}>A♠</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: '0.2rem' }}>BLACKJACK</div>
            </Link>
            <Link to="/house-pulse" className="editorial-card" style={{ padding: '0.9rem', textAlign: 'center' }}>
              <div className="font-display" style={{ fontSize: '1.4rem', color: 'var(--gold-muted)' }}>✦</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: '0.2rem' }}>HOUSE PULSE</div>
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. FEATURED CASINO TABLES
         ================================================================= */}
      <section className="container tk-target-3" style={{ paddingTop: 'clamp(2.25rem, 5vw, 3.5rem)' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <div>
            <span className="eyebrow">CASINO FLOOR</span>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.4rem)', marginTop: '0.2rem' }}>
              Featured Tables
            </h2>
          </div>
          <Link to="/casino" className="btn btn-ghost" style={{ fontSize: '0.76rem' }}>
            Open Full Floor
            <ArrowRight size={14} />
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.15rem',
          }}
        >
          {tables.slice(0, 3).map((t) => (
            <TableCard key={t.id} table={t} />
          ))}
        </div>
      </section>

      {/* =================================================================
          3. LEADERBOARD TEASER & 4. HOUSE PULSE FEED
         ================================================================= */}
      <section
        className="container"
        style={{
          paddingTop: 'clamp(2.25rem, 5vw, 3.5rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: '1.25rem',
          alignItems: 'start',
        }}
      >
        <div className="editorial-card" style={{ padding: '1.25rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.9rem',
            }}
          >
            <div>
              <span className="eyebrow">TOP STANDINGS</span>
              <h3 className="font-display" style={{ fontSize: '1.55rem', marginTop: '0.15rem' }}>
                Chip Leaders
              </h3>
            </div>
            <Link to="/leaderboard" className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-muted)' }}>
              Full Board →
            </Link>
          </div>

          <div style={{ display: 'grid', gap: '0.5rem' }}>
            {leaderboard.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.6rem 0.78rem',
                  borderRadius: '8px',
                  background: entry.isCurrentPlayer
                    ? 'rgba(201, 164, 92, 0.16)'
                    : 'rgba(10, 5, 16, 0.45)',
                  border: entry.isCurrentPlayer
                    ? '1px solid var(--gold-muted)'
                    : '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--gold-muted)', width: '24px' }}>
                    #{entry.rank}
                  </span>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                      {entry.displayName}{' '}
                      {entry.isCurrentPlayer && (
                        <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--gold-sheen)' }}>
                          (YOU)
                        </span>
                      )}
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--stone)' }}>
                      @{entry.username} {entry.isDemoSeed ? '· Demo Seed' : ''}
                    </div>
                  </div>
                </div>
                <span className="mono" style={{ fontWeight: 700, color: 'var(--gold-sheen)' }}>
                  {entry.chips.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <HousePulseFeed events={pulseEvents} limit={4} compact />
      </section>

      {/* =================================================================
          5. SPECIAL EXPERIENCES (DROPS 3, 5, 8)
         ================================================================= */}
      <section className="container" style={{ paddingTop: 'clamp(2.25rem, 5vw, 3.5rem)' }}>
        <div style={{ marginBottom: '1.15rem' }}>
          <span className="eyebrow">SPECIAL ATTRACTIONS</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.4rem)', marginTop: '0.2rem' }}>
            Showdowns &amp; House Ledgers
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
          }}
        >
          <article className="editorial-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fca5a5' }}>
              <Flame size={16} />
              <span className="mono" style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                DROP 3 · INTERVIEW SHOWDOWN
              </span>
            </div>
            <h3 className="font-display" style={{ fontSize: '1.6rem', marginTop: '0.45rem' }}>
              HIRE OR FIRE
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--stone)', marginTop: '0.35rem' }}>
              Guide Violet Jester through a timed interrogation against The Boss (King of Diamonds). Land witty combos and Counter-Questions to unlock CEO status.
            </p>
            <Link to="/hire-or-fire" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
              Enter Interview Room
            </Link>
          </article>

          <article className="editorial-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-muted)' }}>
              <Award size={16} />
              <span className="mono" style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                DROP 5 · FEEDBACK LEDGER
              </span>
            </div>
            <h3 className="font-display" style={{ fontSize: '1.6rem', marginTop: '0.45rem' }}>
              Guest Reviews &amp; Mood
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--stone)', marginTop: '0.35rem' }}>
              Inspect Roman numeral ratings, IST timestamps, Base64-decoded guest portraits, and Violet’s live rating-driven mood response.
            </p>
            <Link to="/feedback" className="btn btn-brass" style={{ marginTop: '1rem', width: '100%' }}>
              Open Feedback Ledger
            </Link>
          </article>

          <article className="editorial-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f3cc73' }}>
              <MessageSquareWarning size={16} />
              <span className="mono" style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                DROP 8 · ROAST MY FORM
              </span>
            </div>
            <h3 className="font-display" style={{ fontSize: '1.6rem', marginTop: '0.45rem' }}>
              VIP Table Reservation
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--stone)', marginTop: '0.35rem' }}>
              Submit a sloppy reservation and watch Violet turn SMUG with tailored roasts and practical fixes—or earn a clean compliment.
            </p>
            <Link to="/roast-form" className="btn btn-brass" style={{ marginTop: '1rem', width: '100%' }}>
              Test Reservation Form
            </Link>
          </article>
        </div>
      </section>

      {/* =================================================================
          6. FOOTER WITH RULES & VIRTUAL-CHIPS DISCLAIMER
         ================================================================= */}
      <footer
        className="container tk-target-4"
        style={{
          marginTop: 'clamp(2.5rem, 6vw, 4rem)',
          paddingTop: '1.75rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <div>
          <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
            THE HOUSE · Fest Casino Night
          </div>
          <p style={{ fontSize: '0.84rem', color: 'var(--stone)', marginTop: '0.4rem' }}>
            Syntax &amp; Stakes 2.0 interactive hackathon platform. Play-money virtual chips only—zero real-world currency, deposits, or cash-outs.
          </p>
        </div>

        <div>
          <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--gold-muted)', marginBottom: '0.4rem' }}>
            HOUSE RULES SUMMARY
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--stone)', display: 'grid', gap: '0.22rem' }}>
            <li>1,000 starter chips awarded strictly once per unique username.</li>
            <li>Table capacity and OPEN/FULL/CLOSED locks enforced by table data.</li>
            <li>Balances and leaderboard ranks derive from one shared ledger.</li>
          </ul>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', alignItems: 'flex-start' }}>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--gold-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <ShieldCheck size={14} />
            LOCAL DEMO MODE ACTIVE
          </span>
          <p style={{ fontSize: '0.8rem', color: 'var(--stone-dim)' }}>
            Persisted in browser storage for festival demonstration. Seeded rival standings are labeled clearly.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem', fontSize: '0.8rem' }}>
            <Link to="/casino" style={{ color: 'var(--gold-muted)' }}>Casino Floor</Link>
            <Link to="/leaderboard" style={{ color: 'var(--gold-muted)' }}>Rankings</Link>
            <Link to="/profile" style={{ color: 'var(--gold-muted)' }}>Profile</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
