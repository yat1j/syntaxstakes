import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Send, Sparkles } from 'lucide-react';
import { VioletAvatar } from '../components/VioletAvatar';
import { useHouse } from '../context/HouseContext';
import { getTodayIsoDate, ROAST_COMPLIMENTS, validateRoastForm } from '../data/roastFormRules';
import { RoastFieldKey, RoastFormValues, RoastValidationError } from '../types/domain';

export const RoastFormPage: React.FC = () => {
  const {
    era,
    interviewRecord,
    setContextualOverride,
    clearContextualOverride,
    pushMandatorySpeech,
    pushPulseEvent,
    addToast,
  } = useHouse();

  const [values, setValues] = useState<RoastFormValues>({
    alias: '',
    email: '',
    phone: '',
    partySize: '2',
    sessionDate: getTodayIsoDate(),
    notes: '',
  });

  const [activeError, setActiveError] = useState<RoastValidationError | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [confirmedReservation, setConfirmedReservation] = useState<RoastFormValues | null>(null);
  const [compliment, setCompliment] = useState<string | null>(null);

  const aliasRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const partyRef = useRef<HTMLInputElement | null>(null);
  const dateRef = useRef<HTMLInputElement | null>(null);
  const submitTimerRef = useRef<number | null>(null);

  const fieldRefs: Record<RoastFieldKey, React.RefObject<HTMLInputElement | null>> = {
    alias: aliasRef,
    email: emailRef,
    phone: phoneRef,
    partySize: partyRef,
    sessionDate: dateRef,
  };

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
      clearContextualOverride('roast');
    };
  }, [clearContextualOverride]);

  // Synchronize Violet's SMUG mood while validation errors exist
  useEffect(() => {
    if (activeError) {
      setContextualOverride({
        source: 'roast',
        expression: 'SMUG',
      });
    } else {
      clearContextualOverride('roast');
    }
  }, [activeError, setContextualOverride, clearContextualOverride]);

  const handleFieldChange = (field: keyof RoastFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (confirmedReservation) {
      setConfirmedReservation(null);
      setCompliment(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const firstFailure = validateRoastForm(values);
    if (firstFailure) {
      setActiveError(firstFailure);
      setConfirmedReservation(null);
      setCompliment(null);
      pushMandatorySpeech(
        `${firstFailure.roast} Fix: ${firstFailure.fix}`,
        'VIOLET · SMUG',
        6500
      );

      const targetRef = fieldRefs[firstFailure.field]?.current;
      if (targetRef) {
        targetRef.focus({ preventScroll: true });
        targetRef.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    // Valid form submission
    setActiveError(null);
    setSubmitting(true);

    submitTimerRef.current = window.setTimeout(() => {
      const praise = ROAST_COMPLIMENTS[Math.floor(Math.random() * ROAST_COMPLIMENTS.length)];
      setCompliment(praise);
      setConfirmedReservation({ ...values });
      setSubmitting(false);

      pushMandatorySpeech(praise, 'VIOLET · HAPPY', 5000);
      pushPulseEvent({
        type: 'roast_form',
        message: `${values.alias.trim()} passed Violet’s VIP Table Reservation check (${values.partySize} seats)`,
        detail: `Session ${values.sessionDate} · Local Demo Confirmation`,
        isSimulated: false,
      });
      addToast({
        kind: 'success',
        title: 'VIP Seat Reserved (Demo)',
        description: `${values.alias.trim()} · Party of ${values.partySize} on ${values.sessionDate}`,
      });
    }, 260);
  };

  const violetExpr = activeError ? 'SMUG' : 'HAPPY';

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.75rem, 4vw, 3rem)' }}>
      <div style={{ marginBottom: '1.35rem' }}>
        <span className="eyebrow">DROP 8 · ROAST MY FORM</span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', marginTop: '0.2rem' }}>
          VIP Table Reservation
        </h1>
        <p style={{ color: 'var(--stone)', fontSize: '0.94rem', marginTop: '0.35rem', maxWidth: '60ch' }}>
          Request a festival booth at THE HOUSE. Submit flawed entries and Violet switches to <strong>SMUG</strong> with a targeted roast and practical fix for the first failing field. Submit cleanly to earn a genuine compliment.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}
      >
        {/* Form Card */}
        <section className="editorial-card" style={{ padding: 'clamp(1.35rem, 3.5vw, 2rem)' }}>
          <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '1rem' }}>
            {/* 1. Alias */}
            <div>
              <label htmlFor="rf-alias" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.32rem' }}>
                Player Alias / Display Name *
              </label>
              <input
                ref={aliasRef}
                id="rf-alias"
                type="text"
                value={values.alias}
                onChange={(e) => handleFieldChange('alias', e.target.value)}
                placeholder="3–24 characters (e.g. VelvetAce)"
                aria-invalid={activeError?.field === 'alias'}
                aria-describedby={activeError?.field === 'alias' ? 'rf-error-alias' : undefined}
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '6px',
                  border:
                    activeError?.field === 'alias'
                      ? '2px solid #f3cc73'
                      : '1px solid var(--border-subtle)',
                  background: 'rgba(10, 5, 16, 0.65)',
                  color: 'var(--ivory)',
                }}
              />
              {activeError?.field === 'alias' && (
                <p id="rf-error-alias" role="alert" style={{ color: '#fde68a', fontSize: '0.82rem', marginTop: '0.35rem' }}>
                  <strong>Roast:</strong> {activeError.roast} <strong>Fix:</strong> {activeError.fix}
                </p>
              )}
            </div>

            {/* 2. Email */}
            <div>
              <label htmlFor="rf-email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.32rem' }}>
                Email Address *
              </label>
              <input
                ref={emailRef}
                id="rf-email"
                type="email"
                value={values.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder="name@example.com"
                aria-invalid={activeError?.field === 'email'}
                aria-describedby={activeError?.field === 'email' ? 'rf-error-email' : undefined}
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '6px',
                  border:
                    activeError?.field === 'email'
                      ? '2px solid #f3cc73'
                      : '1px solid var(--border-subtle)',
                  background: 'rgba(10, 5, 16, 0.65)',
                  color: 'var(--ivory)',
                }}
              />
              {activeError?.field === 'email' && (
                <p id="rf-error-email" role="alert" style={{ color: '#fde68a', fontSize: '0.82rem', marginTop: '0.35rem' }}>
                  <strong>Roast:</strong> {activeError.roast} <strong>Fix:</strong> {activeError.fix}
                </p>
              )}
            </div>

            {/* 3. Phone */}
            <div>
              <label htmlFor="rf-phone" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.32rem' }}>
                Phone Number *
              </label>
              <input
                ref={phoneRef}
                id="rf-phone"
                type="tel"
                value={values.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                placeholder="+91 98765 43210"
                aria-invalid={activeError?.field === 'phone'}
                aria-describedby={activeError?.field === 'phone' ? 'rf-error-phone' : undefined}
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '6px',
                  border:
                    activeError?.field === 'phone'
                      ? '2px solid #f3cc73'
                      : '1px solid var(--border-subtle)',
                  background: 'rgba(10, 5, 16, 0.65)',
                  color: 'var(--ivory)',
                }}
              />
              {activeError?.field === 'phone' && (
                <p id="rf-error-phone" role="alert" style={{ color: '#fde68a', fontSize: '0.82rem', marginTop: '0.35rem' }}>
                  <strong>Roast:</strong> {activeError.roast} <strong>Fix:</strong> {activeError.fix}
                </p>
              )}
            </div>

            {/* 4 & 5. Party Size + Session Date */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.85rem' }}>
              <div>
                <label htmlFor="rf-party" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.32rem' }}>
                  Party Size (1–8) *
                </label>
                <input
                  ref={partyRef}
                  id="rf-party"
                  type="number"
                  min={1}
                  max={8}
                  step={1}
                  value={values.partySize}
                  onChange={(e) => handleFieldChange('partySize', e.target.value)}
                  aria-invalid={activeError?.field === 'partySize'}
                  aria-describedby={activeError?.field === 'partySize' ? 'rf-error-party' : undefined}
                  style={{
                    width: '100%',
                    padding: '0.7rem 0.85rem',
                    borderRadius: '6px',
                    border:
                      activeError?.field === 'partySize'
                        ? '2px solid #f3cc73'
                        : '1px solid var(--border-subtle)',
                    background: 'rgba(10, 5, 16, 0.65)',
                    color: 'var(--ivory)',
                  }}
                />
                {activeError?.field === 'partySize' && (
                  <p id="rf-error-party" role="alert" style={{ color: '#fde68a', fontSize: '0.82rem', marginTop: '0.35rem' }}>
                    <strong>Roast:</strong> {activeError.roast} <strong>Fix:</strong> {activeError.fix}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="rf-date" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.32rem' }}>
                  Preferred Session Date *
                </label>
                <input
                  ref={dateRef}
                  id="rf-date"
                  type="date"
                  value={values.sessionDate}
                  onChange={(e) => handleFieldChange('sessionDate', e.target.value)}
                  aria-invalid={activeError?.field === 'sessionDate'}
                  aria-describedby={activeError?.field === 'sessionDate' ? 'rf-error-date' : undefined}
                  style={{
                    width: '100%',
                    padding: '0.7rem 0.85rem',
                    borderRadius: '6px',
                    border:
                      activeError?.field === 'sessionDate'
                        ? '2px solid #f3cc73'
                        : '1px solid var(--border-subtle)',
                    background: 'rgba(10, 5, 16, 0.65)',
                    color: 'var(--ivory)',
                  }}
                />
                {activeError?.field === 'sessionDate' && (
                  <p id="rf-error-date" role="alert" style={{ color: '#fde68a', fontSize: '0.82rem', marginTop: '0.35rem' }}>
                    <strong>Roast:</strong> {activeError.roast} <strong>Fix:</strong> {activeError.fix}
                  </p>
                )}
              </div>
            </div>

            {/* Optional Note */}
            <div>
              <label htmlFor="rf-notes" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.32rem' }}>
                Table Note <span style={{ color: 'var(--stone)', fontWeight: 400 }}>(Optional)</span>
              </label>
              <input
                id="rf-notes"
                type="text"
                value={values.notes}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                placeholder="Preferred game or booth corner"
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '6px',
                  border: '1px solid var(--border-subtle)',
                  background: 'rgba(10, 5, 16, 0.65)',
                  color: 'var(--ivory)',
                }}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              data-no-ambient-click="true"
              className="btn btn-primary"
              style={{ marginTop: '0.35rem' }}
            >
              <Send size={15} />
              {submitting ? 'Inspecting Entry…' : 'Submit VIP Reservation'}
            </button>
          </form>

          {confirmedReservation && compliment && (
            <div
              role="status"
              style={{
                marginTop: '1.25rem',
                padding: '1rem',
                borderRadius: '10px',
                background: 'rgba(69, 163, 117, 0.14)',
                border: '1px solid #45a375',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.65rem',
              }}
            >
              <CheckCircle2 size={18} color="#6bd49f" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: '0.9rem' }}>
                <div style={{ fontWeight: 700, color: '#86efac' }}>
                  Local Demo Reservation Confirmed
                </div>
                <p style={{ marginTop: '0.2rem' }}>
                  {confirmedReservation.alias.trim()} · Party of {confirmedReservation.partySize} ·{' '}
                  {confirmedReservation.sessionDate}
                </p>
                <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--stone)', marginTop: '0.25rem' }}>
                  Stored in local demo session only (no backend persistence configured).
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Violet Live Critic Panel */}
        <aside className="editorial-card" style={{ padding: '1.5rem', display: 'grid', gap: '1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <VioletAvatar
              expression={violetExpr}
              era={era}
              size="lg"
              hiredReward={interviewRecord.hired}
            />
            <div>
              <span className="eyebrow">FORM CRITIC</span>
              <h2 className="font-display" style={{ fontSize: '1.75rem', marginTop: '0.15rem' }}>
                Violet Jester
              </h2>
              <p className="mono" style={{ fontSize: '0.74rem', color: activeError ? '#f3cc73' : '#6bd49f' }}>
                {activeError ? 'EXPRESSION: SMUG (ERROR DETECTED)' : 'EXPRESSION: HAPPY'}
              </p>
            </div>
          </div>

          <div
            role="status"
            aria-live="polite"
            style={{
              padding: '1rem',
              borderRadius: '10px',
              background: activeError
                ? 'rgba(243, 204, 115, 0.12)'
                : 'rgba(69, 163, 117, 0.12)',
              border: activeError
                ? '1px solid #f3cc73'
                : '1px solid rgba(107, 212, 159, 0.4)',
            }}
          >
            {activeError ? (
              <div style={{ display: 'grid', gap: '0.45rem' }}>
                <div className="mono" style={{ fontSize: '0.72rem', color: '#f3cc73', fontWeight: 700 }}>
                  FIRST FAILED RULE · {activeError.field.toUpperCase()}
                </div>
                <p style={{ fontSize: '0.96rem', fontWeight: 600 }}>“{activeError.roast}”</p>
                <p style={{ fontSize: '0.86rem', color: 'var(--gold-sheen)' }}>
                  <strong>Practical Fix:</strong> {activeError.fix}
                </p>
              </div>
            ) : compliment ? (
              <div style={{ display: 'grid', gap: '0.35rem' }}>
                <div className="mono" style={{ fontSize: '0.72rem', color: '#6bd49f', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sparkles size={13} />
                  CLEAN SUBMISSION
                </div>
                <p style={{ fontSize: '0.96rem' }}>“{compliment}”</p>
              </div>
            ) : (
              <p style={{ fontSize: '0.92rem', color: 'var(--stone)' }}>
                “Go ahead—fill out the VIP reservation form. Impress me with clean formatting, or give me an excuse to look smug.”
              </p>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
};
