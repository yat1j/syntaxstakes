import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Coins, ShieldAlert } from 'lucide-react';
import { useHouse } from '../context/HouseContext';
import {
  createShuffledDeck,
  evaluateHand,
  isRedSuit,
  PlayingCard,
  settleBlackjackHand,
} from '../engines/blackjackEngine';

const WAGER_PRESETS = [25, 50, 100, 250];

export const BlackjackPage: React.FC = () => {
  const { player, tables, enterGuestDemo, settleRound, pushPulseEvent, addToast } = useHouse();
  const table = tables.find((t) => t.gameType === 'blackjack') ?? tables[1];

  const [wager, setWager] = useState<number>(50);
  const [deck, setDeck] = useState<PlayingCard[]>([]);
  const [playerHand, setPlayerHand] = useState<PlayingCard[]>([]);
  const [dealerHand, setDealerHand] = useState<PlayingCard[]>([]);
  const [phase, setPhase] = useState<'betting' | 'playing' | 'settled'>('betting');
  const [outcomeText, setOutcomeText] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeRoundIdRef = useRef<string | null>(null);
  const settledLockRef = useRef<boolean>(false);

  const balance = player?.chips ?? 0;

  const finalizeHand = (pHand: PlayingCard[], dHand: PlayingCard[], activeWager: number) => {
    if (settledLockRef.current || !activeRoundIdRef.current) return;
    settledLockRef.current = true;

    const roundId = activeRoundIdRef.current;
    const settlement = settleBlackjackHand(pHand, dHand, activeWager);
    const won = settlement.netChange > 0;

    const updated = settleRound({
      roundId,
      source: table.name,
      reason: `Blackjack (${settlement.outcome})`,
      netChange: settlement.netChange,
      won,
      profitAmount: won ? settlement.netChange : 0,
    });

    setOutcomeText(settlement.label);
    setPhase('settled');

    if (player) {
      pushPulseEvent({
        type: 'blackjack_round',
        message: `${player.username} finished a Velvet 21 hand (${settlement.outcome.replace('_', ' ')})`,
        detail: `${settlement.netChange >= 0 ? '+' : ''}${settlement.netChange} virtual chips`,
        isSimulated: false,
      });
    }

    addToast({
      kind: won ? 'success' : 'info',
      title: won ? `Blackjack Win (+${settlement.netChange})` : 'Hand Settled',
      description: `Balance: ${updated?.chips.toLocaleString() ?? balance} chips`,
    });
  };

  const handleDeal = () => {
    if (phase === 'playing') return;

    if (!player) {
      enterGuestDemo();
      setErrorMsg('Guest demo pass activated (1,000 chips). Click Deal Hand to play!');
      return;
    }

    if (!Number.isInteger(wager) || wager < table.minBet || wager > table.maxBet) {
      setErrorMsg(`Wager must be an integer between ${table.minBet} and ${table.maxBet} chips.`);
      return;
    }
    if (wager > balance) {
      setErrorMsg('Insufficient virtual chips for this wager.');
      return;
    }

    setErrorMsg(null);
    setOutcomeText(null);
    settledLockRef.current = false;
    activeRoundIdRef.current = `bj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    const fresh = createShuffledDeck();
    const pHand = [fresh[0], fresh[2]];
    const dHand = [fresh[1], fresh[3]];
    const rest = fresh.slice(4);

    setDeck(rest);
    setPlayerHand(pHand);
    setDealerHand(dHand);

    const pEval = evaluateHand(pHand);
    const dEval = evaluateHand(dHand);
    if (pEval.isNatural || dEval.isNatural) {
      finalizeHand(pHand, dHand, wager);
    } else {
      setPhase('playing');
    }
  };

  const handleHit = () => {
    if (phase !== 'playing' || deck.length === 0) return;
    const [nextCard, ...rest] = deck;
    const nextHand = [...playerHand, nextCard];
    setDeck(rest);
    setPlayerHand(nextHand);

    const pEval = evaluateHand(nextHand);
    if (pEval.isBust) {
      finalizeHand(nextHand, dealerHand, wager);
    }
  };

  const handleStand = () => {
    if (phase !== 'playing') return;
    let dHand = [...dealerHand];
    let remaining = [...deck];
    while (evaluateHand(dHand).total < 17 && remaining.length > 0) {
      const [card, ...rest] = remaining;
      dHand = [...dHand, card];
      remaining = rest;
    }
    setDealerHand(dHand);
    setDeck(remaining);
    finalizeHand(playerHand, dHand, wager);
  };

  const playerEval = evaluateHand(playerHand);
  const dealerEval = evaluateHand(dealerHand);

  return (
    <main className="container page-shell-main" style={{ paddingTop: 'clamp(1.5rem, 4vw, 2.75rem)' }}>
      <div style={{ marginBottom: '1.1rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <Link to="/casino" className="btn btn-ghost" style={{ padding: '0.45rem 0.85rem', fontSize: '0.74rem' }}>
          <ArrowLeft size={14} />
          Back to Casino Floor
        </Link>
        <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-muted)' }}>
          VIRTUAL CHIPS ONLY · DEALER STANDS ON 17
        </span>
      </div>

      <div
        className="editorial-card"
        style={{
          padding: 'clamp(1.35rem, 3.5vw, 2rem)',
          display: 'grid',
          gap: '1.4rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <span className="eyebrow">{table.name}</span>
            <h1 className="font-display" style={{ fontSize: '2.1rem', marginTop: '0.15rem' }}>
              Velvet 21 Blackjack
            </h1>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Coins size={17} color="var(--gold-muted)" />
            <span className="mono" style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--gold-sheen)' }}>
              {player ? `${balance.toLocaleString()} chips` : 'Guest pass needed'}
            </span>
          </div>
        </div>

        {/* Table Felt Area */}
        <div
          style={{
            padding: '1.35rem',
            borderRadius: '12px',
            background: 'radial-gradient(circle at 50% 35%, #193b2d, #0d2018)',
            border: '1px solid rgba(226, 194, 125, 0.35)',
            display: 'grid',
            gap: '1.4rem',
          }}
        >
          {/* Dealer Hand */}
          <div>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-muted)', marginBottom: '0.5rem' }}>
              HOUSE DEALER {dealerHand.length > 0 ? (phase === 'playing' ? '(1 card hidden)' : `· Total ${dealerEval.total}`) : ''}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', minHeight: '94px' }}>
              {dealerHand.map((card, idx) => {
                const hidden = phase === 'playing' && idx === 1;
                return (
                  <div
                    key={card.id}
                    style={{
                      width: '66px',
                      height: '94px',
                      borderRadius: '8px',
                      background: hidden
                        ? 'repeating-linear-gradient(45deg, #4b1d3f, #4b1d3f 6px, #2b0f26 6px, #2b0f26 12px)'
                        : '#f9f5ec',
                      color: hidden ? '#e2c27d' : isRedSuit(card.suit) ? '#b91c2c' : '#16111c',
                      border: '1px solid var(--gold-muted)',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 700,
                      fontSize: '1.15rem',
                      boxShadow: '0 6px 14px rgba(0,0,0,0.45)',
                    }}
                  >
                    {hidden ? '♠' : `${card.rank}${card.suit}`}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="editorial-divider" />

          {/* Player Hand */}
          <div>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-muted)', marginBottom: '0.5rem' }}>
              YOUR HAND {playerHand.length > 0 ? `· Total ${playerEval.total}${playerEval.isSoft ? ' (Soft)' : ''}` : ''}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', minHeight: '94px' }}>
              {playerHand.map((card) => (
                <div
                  key={card.id}
                  style={{
                    width: '66px',
                    height: '94px',
                    borderRadius: '8px',
                    background: '#f9f5ec',
                    color: isRedSuit(card.suit) ? '#b91c2c' : '#16111c',
                    border: '1px solid var(--gold-muted)',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 700,
                    fontSize: '1.15rem',
                    boxShadow: '0 6px 14px rgba(0,0,0,0.45)',
                  }}
                >
                  {card.rank}
                  {card.suit}
                </div>
              ))}
            </div>
          </div>
        </div>

        {outcomeText && (
          <div
            role="status"
            style={{
              padding: '0.85rem 1rem',
              borderRadius: '8px',
              background: 'rgba(201, 164, 92, 0.14)',
              border: '1px solid var(--gold-muted)',
              fontWeight: 600,
            }}
          >
            {outcomeText}
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            style={{
              padding: '0.75rem 0.9rem',
              borderRadius: '8px',
              background: 'rgba(194, 75, 75, 0.16)',
              border: '1px solid #ef4444',
              color: '#fecaca',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <ShieldAlert size={16} />
            {errorMsg}
          </div>
        )}

        {/* Controls */}
        {phase === 'playing' ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button type="button" onClick={handleHit} className="btn btn-primary" style={{ flex: '1 1 160px' }}>
              Hit (Draw Card)
            </button>
            <button type="button" onClick={handleStand} className="btn btn-brass" style={{ flex: '1 1 160px' }}>
              Stand
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {WAGER_PRESETS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setWager(amt)}
                  className={wager === amt ? 'btn btn-brass' : 'btn btn-ghost'}
                  style={{ padding: '0.48rem 0.8rem', fontSize: '0.78rem' }}
                >
                  {amt}
                </button>
              ))}
            </div>
            <button type="button" onClick={handleDeal} className="btn btn-primary" style={{ flex: '1 1 200px' }}>
              {player ? `Deal Hand (${wager} chips)` : 'Activate Guest Pass & Deal'}
            </button>
          </div>
        )}
      </div>
    </main>
  );
};
