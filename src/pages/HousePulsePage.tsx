import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { HousePulseFeed } from '../components/HousePulseFeed';
import { useHouse } from '../context/HouseContext';

export const HousePulsePage: React.FC = () => {
  const { pulseEvents } = useHouse();

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.75rem, 4vw, 3rem)' }}>
      <div style={{ marginBottom: '1.1rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <Link to="/casino" className="btn btn-ghost" style={{ padding: '0.45rem 0.85rem', fontSize: '0.74rem' }}>
          <ArrowLeft size={14} />
          Back to Casino Floor
        </Link>
      </div>

      <div style={{ marginBottom: '1.25rem' }}>
        <span className="eyebrow">SIGNATURE EXPERIENCE</span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', marginTop: '0.2rem' }}>
          HOUSE PULSE
        </h1>
        <p style={{ color: 'var(--stone)', fontSize: '0.95rem', marginTop: '0.35rem', maxWidth: '60ch' }}>
          Every game settlement, registration, interview verdict, reservation, and Hostile Takeover alert is logged here in real time within this browser session. Seeded demo atmosphere entries are explicitly marked.
        </p>
      </div>

      <HousePulseFeed events={pulseEvents} />
    </main>
  );
};
