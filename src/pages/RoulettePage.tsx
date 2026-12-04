import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Coins, RotateCw, ShieldAlert } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import {
  RouletteBetType,
  spinRouletteRound,
  validateRouletteWager,
} from '../engines/rouletteEngine';
import { RouletteRoundRecord } from '../types/domain';

const CHIP_PRESETS = [10, 25, 50, 100, 250];

export const RoulettePage: React.FC = () => {
  const {
    player,
    tables,
    enterGuestDemo,
    settleRound,
    pushPulseEvent,
    pushMandatorySpeech,
    addToast,
  } = useHouse();

  const table = tables.find((t) => t.gameType === 'roulette') ?? tables[0];

  const [betType, setBetType] = useState<RouletteBetType>('red');
  const [wager, setWager] = useState<number>(25);
  const [spinning, setSpinning] = useState<boolean>(false);
  const [wheelAngle, setWheelAngle] = useState<number>(0);
  const [lastOutcome, setLastOutcome] = useState<RouletteRoundRecord | null>(null);
  const [history, setHistory] = useState<RouletteRoundRecord[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const spinLockRef = useRef<boolean>(false);
  const spinTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current !== null) {
        window.clearTimeout(spinTimerRef.current);
      }
    };
  }, []);

  const balance = player?.chips ?? 0;

  const handleSpin = () => {
    if (spinLockRef.current || spinning) return;

    if (!player) {
      enterGuestDemo();
      setErrorMsg('Guest demo pass activated with 1,000 starter chips. Click Spin again to place your bet!');
      return;
    }

    const validationError = validateRouletteWager(wager, balance, table.minBet, table.maxBet);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setErrorMsg(null);
    spinLockRef.current = true;
    setSpinning(true);

    const roundId = `rl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const result = spinRouletteRound(betType, wager);
    setWheelAngle((prev) => prev + 1080 + result.number * 9.7);

    spinTimerRef.current = window.setTimeout(() => {
      const settledPlayer = settleRound({
        roundId,
        source: 'The Crimson Wheel',
        reason: `Roulette ${result.betType.toUpperCase()} (${result.number} ${result.color})`,
        netChange: result.netChange,
        won: result.won,
        profitAmount: result.won ? result.wager : 0,
        achievementToGrant: result.won && result.wager >= 100 ? 'Crimson High Roller' : undefined,
      });

      const record: RouletteRoundRecord = {
        id: roundId,
        number: result.number,
        color: result.color,
        betType: result.betType,
        wager: result.wager,
        payout: result.payout,
        netChange: result.netChange,
        won: result.won,
        timestamp: new Date().toISOString(),
      };

      setLastOutcome(record);
      setHistory((prev) => [record, ...prev].slice(0, 8));
      setSpinning(false);
      spinLockRef.current = false;

      pushPulseEvent({
        type: 'roulette_round',
        message: `${player.username} spun ${result.number} ${result.color.toUpperCase()} on The Crimson Wheel`,
        detail: result.won
          ? `+${result.netChange} virtual chips (Balance: ${settledPlayer?.chips.toLocaleString() ?? balance})`
          : `${result.netChange} virtual chips`,
        isSimulated: false,
      });

      if (result.won) {
        pushMandatorySpeech(
          `Landed ${result.number} ${result.color}! +${result.netChange} virtual chips straight to your stack.`,
          'ROULETTE WIN',
          3800
        );
      }

      addToast({
        kind: result.won ? 'success' : 'info',
        title: result.won ? `Won +${result.netChange} Chips` : `Result: ${result.number} ${result.color}`,
        description: `Confirmed balance: ${settledPlayer?.chips.toLocaleString() ?? balance} chips`,
      });
    }, 1100);
  };

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.5rem, 4vw, 2.75rem)' }}>
      <div style={{ marginBottom: '1.1rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <Link to="/casino" className="btn btn-ghost" style={{ padding: '0.45rem 0.85rem', fontSize: '0.74rem' }}>
          <ArrowLeft size={14} />
          Back to Casino Floor
        </Link>
        <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-muted)' }}>
          VIRTUAL CHIPS ONLY · NO REAL-MONEY WAGERING
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}
      >
        {/* Left: Roulette Wheel & Outcome */}
        <section className="editorial-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span className="eyebrow">{table.name}</span>
            <span className="status-pill status-pill--open">OPEN · {table.occupancy}/{table.capacity}</span>
          </div>

          {/* CSS Tactile Roulette Wheel */}
          <div
            style={{
              width: 'min(260px, 68vw)',
              height: 'min(260px, 68vw)',
              margin: '0.75rem auto 1.25rem',
              position: 'relative',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background:
                  'conic-gradient(#146b3a 0deg 10deg, #9e1f2b 10deg 20deg, #16111c 20deg 30deg, #9e1f2b 30deg 40deg, #16111c 40deg 50deg, #9e1f2b 50deg 60deg, #16111c 60deg 70deg, #9e1f2b 70deg 80deg, #16111c 80deg 90deg, #9e1f2b 90deg 100deg, #16111c 100deg 110deg, #9e1f2b 110deg 120deg, #16111c 120deg 130deg, #9e1f2b 130deg 140deg, #16111c 140deg 150deg, #9e1f2b 150deg 160deg, #16111c 160deg 170deg, #9e1f2b 170deg 180deg, #16111c 180deg 190deg, #9e1f2b 190deg 200deg, #16111c 200deg 210deg, #9e1f2b 210deg 220deg, #16111c 220deg 230deg, #9e1f2b 230deg 240deg, #16111c 240deg 250deg, #9e1f2b 250deg 260deg, #16111c 260deg 270deg, #9e1f2b 270deg 280deg, #16111c 280deg 290deg, #9e1f2b 290deg 300deg, #16111c 300deg 310deg, #9e1f2b 310deg 320deg, #16111c 320deg 330deg, #9e1f2b 330deg 340deg, #16111c 340deg 350deg, #9e1f2b 350deg 360deg)',
                border: '6px solid var(--brass)',
                boxShadow: 'inset 0 0 24px rgba(0,0,0,0.75), 0 12px 34px rgba(0,0,0,0.6)',
                transform: `rotate(${wheelAngle}deg)`,
                transition: 'transform 1050ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                width: '44%',
                height: '44%',
                borderRadius: '50%',
                background: 'radial-gradient(circle, #2a1834, #100717)',
                border: '3px solid var(--gold-muted)',
                display: 'grid',
                placeItems: 'center',
                boxShadow: '0 6px 20px rgba(0,0,0,0.8)',
              }}
            >
              {spinning ? (
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--gold-sheen)' }}>
                  SPINNING…
                </span>
              ) : lastOutcome ? (
                <div>
                  <div className="font-display" style={{ fontSize: '2.2rem', lineHeight: 1 }}>
                    {lastOutcome.number}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.68rem',
                      textTransform: 'uppercase',
                      color:
                        lastOutcome.color === 'red'
                          ? '#f87171'
                          : lastOutcome.color === 'green'
                          ? '#6bd49f'
                          : 'var(--stone)',
                    }}
                  >
                    {lastOutcome.color}
                  </div>
                </div>
              ) : (
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--stone)' }}>
                  0 – 36
                </span>
              )}
            </div>
          </div>

          {lastOutcome && (
            <div
              role="status"
              style={{
                padding: '0.85rem',
                borderRadius: '8px',
                background: lastOutcome.won
                  ? 'rgba(69, 163, 117, 0.14)'
                  : 'rgba(194, 75, 75, 0.14)',
                border: lastOutcome.won
                  ? '1px solid #45a375'
                  : '1px solid rgba(194, 75, 75, 0.5)',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                {lastOutcome.won
                  ? `WIN! +${lastOutcome.netChange.toLocaleString()} virtual chips`
                  : `House wins (${lastOutcome.number} ${lastOutcome.color}) · ${lastOutcome.netChange} chips`}
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--stone)', marginTop: '0.2rem' }}>
                Bet: {lastOutcome.betType.toUpperCase()} · Wager: {lastOutcome.wager} · Confirmed Balance: {balance.toLocaleString()}
              </div>
            </div>
          )}

          {/* Recent History */}
          {history.length > 0 && (
            <div style={{ marginTop: '1.1rem', textAlign: 'left' }}>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--gold-muted)', marginBottom: '0.45rem' }}>
                RECENT SPINS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {history.map((h) => (
                  <span
                    key={h.id}
                    className="mono"
                    style={{
                      fontSize: '0.74rem',
                      padding: '0.22rem 0.55rem',
                      borderRadius: '6px',
                      background:
                        h.color === 'red'
                          ? 'rgba(158, 31, 43, 0.7)'
                          : h.color === 'green'
                          ? 'rgba(20, 107, 58, 0.7)'
                          : 'rgba(25, 19, 32, 0.9)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {h.number} {h.won ? `(+${h.netChange})` : `(${h.netChange})`}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Right: Bet Controls & Rules */}
        <section className="editorial-card" style={{ padding: '1.5rem', display: 'grid', gap: '1.15rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h1 className="font-display" style={{ fontSize: '2rem' }}>
              Place Your Wager
            </h1>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Coins size={16} color="var(--gold-muted)" />
              <span className="mono" style={{ fontWeight: 700, color: 'var(--gold-sheen)' }}>
                {player ? `${balance.toLocaleString()} chips` : 'No active pass'}
              </span>
            </div>
          </div>

          {/* Bet Selection */}
          <div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--gold-muted)', marginBottom: '0.45rem' }}>
              1. SELECT EVEN-MONEY BET (PAYS 1:1)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.6rem' }}>
              {(
                [
                  { id: 'red', label: 'RED', sub: '18 red pockets' },
                  { id: 'black', label: 'BLACK', sub: '18 black pockets' },
                  { id: 'odd', label: 'ODD', sub: 'Odd 1–35' },
                  { id: 'even', label: 'EVEN', sub: 'Even 2–36' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={spinning}
                  onClick={() => setBetType(opt.id)}
                  aria-pressed={betType === opt.id}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border:
                      betType === opt.id
                        ? '2px solid var(--gold-muted)'
                        : '1px solid var(--border-subtle)',
                    background:
                      opt.id === 'red'
                        ? 'rgba(158, 31, 43, 0.32)'
                        : opt.id === 'black'
                        ? 'rgba(14, 10, 20, 0.8)'
                        : 'rgba(255, 255, 255, 0.04)',
                    color: 'var(--ivory)',
                    cursor: spinning ? 'not-allowed' : 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div className="mono" style={{ fontWeight: 700, fontSize: '0.88rem' }}>{opt.label}</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--stone)' }}>{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Chip Amount */}
          <div>
            <label htmlFor="roulette-wager" className="mono" style={{ display: 'block', fontSize: '0.72rem', color: 'var(--gold-muted)', marginBottom: '0.45rem' }}>
              2. WAGER AMOUNT ({table.minBet}–{table.maxBet} CHIPS)
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.6rem' }}>
              {CHIP_PRESETS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  disabled={spinning}
                  onClick={() => {
                    setWager(amt);
                    setErrorMsg(null);
                  }}
                  className={wager === amt ? 'btn btn-brass' : 'btn btn-ghost'}
                  style={{ padding: '0.4rem 0.72rem', fontSize: '0.76rem' }}
                >
                  {amt}
                </button>
              ))}
            </div>
            <input
              id="roulette-wager"
              type="number"
              min={table.minBet}
              max={table.maxBet}
              step={1}
              disabled={spinning}
              value={wager}
              onChange={(e) => {
                setWager(Number(e.target.value));
                setErrorMsg(null);
              }}
              style={{
                width: '100%',
                padding: '0.68rem 0.85rem',
                borderRadius: '6px',
                border: '1px solid var(--border-subtle)',
                background: 'rgba(10, 5, 16, 0.65)',
                color: 'var(--ivory)',
              }}
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              style={{
                padding: '0.7rem 0.85rem',
                borderRadius: '8px',
                background: 'rgba(194, 75, 75, 0.16)',
                border: '1px solid #ef4444',
                color: '#fecaca',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <ShieldAlert size={16} />
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            className="btn btn-primary"
            disabled={spinning}
            onClick={handleSpin}
            style={{ width: '100%', paddingBlock: '0.95rem' }}
          >
            <RotateCw size={16} />
            {spinning
              ? 'Wheel in Motion…'
              : player
              ? `Spin Wheel (${wager} chips on ${betType.toUpperCase()})`
              : 'Activate Guest Pass & Spin'}
          </button>

          <div className="editorial-divider" />

          <div>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--gold-muted)', marginBottom: '0.35rem' }}>
              DOCUMENTED PAYOUTS &amp; RULES
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--stone)', display: 'grid', gap: '0.25rem' }}>
              {table.rules.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
};
