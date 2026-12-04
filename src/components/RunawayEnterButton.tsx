import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHouse } from '../context/HouseContext';
import { RUNAWAY_COMMENTS } from '../data/mascotConfig';

const SAFE_OFFSETS: Array<{ x: number; y: number }> = [
  { x: 96, y: -32 },
  { x: -16, y: 42 },
  { x: 118, y: 26 },
];

export const RunawayEnterButton: React.FC = () => {
  const navigate = useNavigate();
  const { player, pushMandatorySpeech, setAmbientMoodState } = useHouse();
  const [escapes, setEscapes] = useState(0);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const gaveUp = escapes >= 3;

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    // Only apply runaway evasion to mouse interactions on viewports >= 640px
    if (e.pointerType !== 'mouse') return;
    if (window.innerWidth < 640) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (escapes < 3) {
      const nextStep = escapes + 1;
      setEscapes(nextStep);
      const nextOffset = SAFE_OFFSETS[escapes] ?? { x: 40, y: -20 };
      setOffset(nextOffset);
      pushMandatorySpeech(
        RUNAWAY_COMMENTS.escapes[escapes],
        `Runaway CTA (${nextStep}/3)`,
        3200
      );
      return;
    }

    if (escapes === 3) {
      setEscapes(4);
      setOffset({ x: 0, y: 0 });
      setAmbientMoodState('ANNOYED', false);
      pushMandatorySpeech(RUNAWAY_COMMENTS.giveUp, 'Mood: ANNOYED', 4200);
    }
  };

  const handleActivate = () => {
    navigate(player ? '/casino' : '/enter');
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '58px',
        display: 'inline-flex',
        alignItems: 'center',
      }}
    >
      <button
        type="button"
        onPointerEnter={handlePointerEnter}
        onClick={handleActivate}
        data-no-ambient-click="true"
        className="btn btn-primary"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          position: 'relative',
          zIndex: 2,
          whiteSpace: 'nowrap',
        }}
      >
        {gaveUp ? RUNAWAY_COMMENTS.buttonGiveUpLabel : 'ENTER THE HOUSE'}
      </button>
    </div>
  );
};
