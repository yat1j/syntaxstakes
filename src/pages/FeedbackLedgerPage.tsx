import React, { useEffect, useMemo } from 'react';
import { Star } from 'lucide-react';
import { VioletAvatar } from '../components/VioletAvatar';
import { useHouse } from '../context/HouseContext';
import { parseFeedbackLedger } from '../data/feedbackData';

export const FeedbackLedgerPage: React.FC = () => {
  const { era, setContextualOverride, clearContextualOverride, interviewRecord } = useHouse();

  const { entries, averageRating, feedbackMood } = useMemo(() => parseFeedbackLedger(), []);

  // Apply Drop 5 feedback-driven mood override while viewing Feedback Ledger
  useEffect(() => {
    setContextualOverride({
      source: 'feedback',
      expression: feedbackMood,
    });
    return () => {
      clearContextualOverride('feedback');
    };
  }, [feedbackMood, setContextualOverride, clearContextualOverride]);

  const meanPct = Math.min(100, Math.max(0, (averageRating / 5) * 100));

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.75rem, 4vw, 3rem)' }}>
      {/* Header & Aggregate Meter */}
      <div
        className="editorial-card"
        style={{
          padding: 'clamp(1.35rem, 3.5vw, 2rem)',
          marginBottom: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '1.5rem',
          alignItems: 'center',
        }}
      >
        <div>
          <span className="eyebrow">DROP 5 · GUEST REVIEWS</span>
          <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', marginTop: '0.2rem' }}>
            The Feedback Ledger
          </h1>
          <p style={{ color: 'var(--stone)', fontSize: '0.93rem', marginTop: '0.35rem' }}>
            Roman numeral ratings parsed from raw ledger records, Unix timestamps converted to{' '}
            <strong style={{ color: 'var(--ivory)' }}>Asia/Kolkata (IST)</strong>, Base64-decoded portraits via{' '}
            <code>atob()</code>, reversed-string recovery, and Violet’s average-driven mood.
          </p>

          {/* Custom Aggregate Rating Bar (no chart library) */}
          <div style={{ marginTop: '1.15rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--gold-muted)' }}>
                MEAN RATING ({entries.length} REVIEWS)
              </span>
              <span className="mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--gold-sheen)' }}>
                {averageRating.toFixed(1)} / 5
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={averageRating}
              aria-valuemin={0}
              aria-valuemax={5}
              aria-label="Average guest rating"
              style={{
                height: '12px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.08)',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  width: `${meanPct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--accent-primary), var(--gold-muted))',
                }}
              />
            </div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--stone)', marginTop: '0.35rem' }}>
              Mood Rule: ≥ 4.0 HAPPY · 3.0–3.99 NEUTRAL · &lt; 3.0 SAD → Current: <strong>{feedbackMood}</strong>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.1rem',
            padding: '1rem',
            borderRadius: '12px',
            background: 'rgba(10, 5, 16, 0.55)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <VioletAvatar
            expression={feedbackMood}
            era={era}
            size="md"
            hiredReward={interviewRecord.hired}
          />
          <div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--gold-muted)' }}>
              LEDGER MOOD: {feedbackMood}
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--ivory)', marginTop: '0.25rem' }}>
              “{averageRating.toFixed(1)} out of 5 across the board—not flawless, not catastrophic. Just honest fest feedback!”
            </p>
          </div>
        </div>
      </div>

      {/* Cards sorted newest first */}
      <section aria-label="Guest feedback cards" style={{ display: 'grid', gap: '1rem' }}>
        {entries.map((entry) => (
          <article
            key={entry.id}
            className="editorial-card"
            style={{
              padding: '1.25rem',
              display: 'grid',
              gap: '0.85rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                {entry.photoUrl ? (
                  <img
                    src={entry.photoUrl}
                    alt={`${entry.author} avatar`}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      border: '1px solid var(--gold-muted)',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div
                    className="mono"
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      border: '1px solid var(--border-strong)',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 700,
                    }}
                  >
                    {entry.author.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{entry.author}</div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--stone)' }}>
                    {entry.formattedDateIST}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--gold-muted)' }}>
                  {entry.romanRating}/V ({entry.numericRating})
                </span>
                <div aria-label={`${entry.numericRating} out of 5 stars`} style={{ display: 'inline-flex', gap: '2px' }}>
                  {[1, 2, 3, 4, 5].map((starIdx) => (
                    <Star
                      key={starIdx}
                      size={15}
                      fill={starIdx <= entry.numericRating ? '#f3cc73' : 'transparent'}
                      color={starIdx <= entry.numericRating ? '#f3cc73' : 'var(--stone-dim)'}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.96rem', color: 'var(--ivory)', lineHeight: 1.55 }}>
              “{entry.comment}”
            </p>

            <div
              style={{
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                background: 'rgba(109, 40, 217, 0.14)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.84rem',
                color: 'var(--stone)',
              }}
            >
              <strong style={{ color: 'var(--gold-muted)' }}>Violet’s Note:</strong> {entry.violetReaction}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};
