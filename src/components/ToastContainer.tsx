import React from 'react';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useHouse } from '../context/HouseContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useHouse();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      style={{
        position: 'fixed',
        top: '5.5rem',
        right: '1rem',
        zIndex: 'var(--z-toast)',
        display: 'grid',
        gap: '0.55rem',
        width: 'min(340px, calc(100vw - 2rem))',
        pointerEvents: 'none',
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="editorial-card animate-fade-up"
          style={{
            pointerEvents: 'auto',
            padding: '0.78rem 0.95rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.65rem',
            borderColor:
              t.kind === 'error'
                ? '#ef4444'
                : t.kind === 'success'
                ? '#45a375'
                : 'var(--border-strong)',
          }}
        >
          <span style={{ marginTop: '2px', flexShrink: 0 }}>
            {t.kind === 'success' ? (
              <CheckCircle2 size={17} color="#6bd49f" />
            ) : t.kind === 'error' ? (
              <XCircle size={17} color="#fca5a5" />
            ) : (
              <Info size={17} color="var(--gold-muted)" />
            )}
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{t.title}</div>
            {t.description && (
              <div style={{ fontSize: '0.78rem', color: 'var(--stone)', marginTop: '0.15rem' }}>
                {t.description}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss notification"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--stone)',
              cursor: 'pointer',
              padding: '2px',
            }}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
