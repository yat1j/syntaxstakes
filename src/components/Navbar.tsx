import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Award, Coins, Menu, Sparkles, User, X } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import { EraSelector } from './EraSelector';

const NAV_LINKS = [
  { to: '/casino', label: 'Casino Floor' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/house-pulse', label: 'House Pulse' },
  { to: '/hire-or-fire', label: 'Hire or Fire' },
  { to: '/feedback', label: 'Feedback' },
  { to: '/roast-form', label: 'Roast Form' },
];

export const Navbar: React.FC = () => {
  const { era, player, interviewRecord, triggerTakeoverNow } = useHouse();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="tk-target-1"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 'var(--z-nav)',
        backdropFilter: era === '1999' ? 'none' : 'blur(12px)',
        background:
          era === '1999'
            ? '#170f21'
            : era === '2010'
            ? 'linear-gradient(180deg, rgba(41, 18, 82, 0.96), rgba(20, 8, 43, 0.94))'
            : 'rgba(11, 6, 17, 0.88)',
        borderBottom:
          era === '1999'
            ? '2px solid #8a7b9c'
            : '1px solid var(--border-subtle)',
        transition: 'background var(--era-transition), border-color var(--era-transition)',
      }}
    >
      {/* Top micro marquee / disclaimer strip */}
      <div
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          background: era === '1999' ? '#0d0714' : 'rgba(0,0,0,0.28)',
          padding: '0.26rem 1rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <span className="mono" style={{ fontSize: '0.66rem', letterSpacing: '0.12em', color: 'var(--gold-muted)' }}>
          {era === '1999'
            ? '✦ WELCOME TO THE HOUSE - FEST CASINO NIGHT ✦ VIRTUAL CHIPS ONLY ✦'
            : 'VIRTUAL CHIPS ONLY · PLAY-MONEY COLLEGE FEST PLATFORM · NO REAL-MONEY WAGERING'}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            type="button"
            onClick={triggerTakeoverNow}
            className="mono"
            title="Test Drop 6 Hostile Takeover immediately (also triggers automatically 30–60s after entry)"
            style={{
              background: 'transparent',
              border: '1px solid var(--border-subtle)',
              borderRadius: '4px',
              color: 'var(--stone)',
              fontSize: '0.64rem',
              padding: '0.12rem 0.45rem',
              cursor: 'pointer',
            }}
          >
            <Sparkles size={10} style={{ verticalAlign: 'middle', marginRight: '3px' }} />
            Trigger Takeover Demo
          </button>
        </div>
      </div>

      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.9rem',
          minHeight: '64px',
          paddingBlock: '0.55rem',
        }}
      >
        {/* Brand Wordmark */}
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.55rem',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: '32px',
              height: '32px',
              borderRadius: era === '1999' ? '2px' : '8px',
              background: 'var(--cta-bg)',
              border: '1px solid var(--gold-muted)',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.1rem',
              color: 'var(--gold-sheen)',
            }}
          >
            ♠
          </span>
          <div>
            <div
              className="font-display"
              style={{ fontSize: '1.35rem', fontWeight: 700, lineHeight: 1, letterSpacing: '0.03em' }}
            >
              THE HOUSE
            </div>
            <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--gold-muted)', letterSpacing: '0.14em' }}>
              SYNTAX &amp; STAKES 2.0
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            flexWrap: 'wrap',
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                padding: '0.4rem 0.72rem',
                borderRadius: era === '1999' ? '0px' : '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.03em',
                color: isActive ? 'var(--gold-sheen)' : 'var(--stone)',
                background: isActive ? 'rgba(201, 164, 92, 0.16)' : 'transparent',
                border: isActive
                  ? '1px solid var(--border-strong)'
                  : '1px solid transparent',
                whiteSpace: 'nowrap',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls: Era Selector + Player Chip Wallet */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
          <div className="era-desktop-wrap">
            <EraSelector />
          </div>

          {player ? (
            <Link
              to="/profile"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.35rem 0.75rem',
                borderRadius: era === '1999' ? '0px' : '999px',
                background: 'rgba(201, 164, 92, 0.12)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <Coins size={15} color="var(--gold-muted)" />
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--gold-sheen)' }}>
                {player.chips.toLocaleString()}
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--ivory)', fontWeight: 600 }}>
                @{player.username}
              </span>
              {interviewRecord.hired && (
                <span title="Employee of the Month Unlocked" style={{ color: '#fde047', display: 'inline-flex' }}>
                  <Award size={14} />
                </span>
              )}
            </Link>
          ) : (
            <Link to="/enter" className="btn btn-brass" style={{ padding: '0.42rem 0.85rem', fontSize: '0.75rem' }}>
              <User size={14} />
              Sign In
            </Link>
          )}

          <button
            type="button"
            className="mobile-menu-btn btn btn-ghost"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            style={{ padding: '0.4rem 0.55rem' }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="mobile-drawer"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            padding: '0.9rem 1rem 1.15rem',
            background: 'var(--bg-charcoal)',
          }}
        >
          <div style={{ marginBottom: '0.85rem' }}>
            <EraSelector />
          </div>
          <div style={{ display: 'grid', gap: '0.4rem' }}>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                style={({ isActive }) => ({
                  padding: '0.55rem 0.8rem',
                  borderRadius: '6px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--gold-sheen)' : 'var(--ivory)',
                  background: isActive ? 'rgba(201, 164, 92, 0.16)' : 'rgba(255,255,255,0.03)',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .mobile-menu-btn { display: none; }
        .mobile-drawer { display: none; }
        @media (max-width: 1080px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
          .mobile-drawer { display: block !important; }
        }
        @media (max-width: 640px) {
          .era-desktop-wrap { display: none; }
        }
      `}</style>
    </header>
  );
};
