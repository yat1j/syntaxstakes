import React, { useEffect, useRef, useState } from 'react';
import { EraId } from '../types/domain';

interface EraHeroMediaProps {
  era: EraId;
  mode: 'framed' | 'backdrop';
}

const SEGMENT_BOUNDS: Record<EraId, { start: number; end: number; poster: string }> = {
  '1999': {
    start: 1.7,
    end: 3.6,
    poster: '/assets/posters/hands-poster.jpg',
  },
  '2010': {
    start: 1.7,
    end: 3.6,
    poster: '/assets/posters/hands-poster.jpg',
  },
  '2077': {
    start: 5.1,
    end: 9.85,
    poster: '/assets/posters/future-poster.jpg',
  },
};

export const EraHeroMedia: React.FC<EraHeroMediaProps> = ({ era, mode }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const bounds = SEGMENT_BOUNDS[era];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reducedMotion || videoFailed) return;

    const seekToStart = () => {
      try {
        if (vid.readyState >= 1) {
          vid.currentTime = bounds.start;
          const playPromise = vid.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              // Autoplay blocked; keep poster/frame graceful without breaking controls
            });
          }
        }
      } catch {
        // ignore seek error
      }
    };

    const handleTimeUpdate = () => {
      if (vid.currentTime < bounds.start || vid.currentTime >= bounds.end) {
        vid.currentTime = bounds.start;
      }
    };

    vid.addEventListener('loadedmetadata', seekToStart);
    vid.addEventListener('timeupdate', handleTimeUpdate);
    seekToStart();

    return () => {
      vid.removeEventListener('loadedmetadata', seekToStart);
      vid.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [era, bounds.start, bounds.end, reducedMotion, videoFailed]);

  const filterStyle =
    era === '1999'
      ? 'contrast(1.22) saturate(0.92)'
      : era === '2010'
      ? 'saturate(1.18) brightness(1.06)'
      : 'contrast(1.06) saturate(1.1)';

  return (
    <div
      aria-hidden="true"
      style={{
        position: mode === 'backdrop' ? 'absolute' : 'relative',
        inset: mode === 'backdrop' ? 0 : undefined,
        width: '100%',
        height: mode === 'backdrop' ? '100%' : 'clamp(280px, 38vw, 410px)',
        overflow: 'hidden',
        borderRadius:
          mode === 'backdrop'
            ? 0
            : era === '1999'
            ? '2px'
            : '18px',
        border:
          mode === 'backdrop'
            ? 'none'
            : era === '1999'
            ? '3px ridge #9a88ad'
            : '2px solid rgba(243, 204, 115, 0.5)',
        boxShadow:
          mode === 'backdrop'
            ? 'none'
            : era === '1999'
            ? '6px 6px 0 #000'
            : '0 18px 48px rgba(102, 45, 145, 0.55), inset 0 1px 0 rgba(255,255,255,0.35)',
        pointerEvents: 'none',
        background: '#0d0614',
      }}
    >
      {reducedMotion || videoFailed ? (
        <img
          src={bounds.poster}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: era !== '2077' ? 'scale(1.18)' : 'none',
            filter: filterStyle,
            imageRendering: era === '1999' ? 'pixelated' : 'auto',
          }}
        />
      ) : (
        <video
          ref={videoRef}
          src="/videos/house-landing.mp4"
          poster={bounds.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            // Crop top/bottom slight source artifacts on hands segment
            transform: era !== '2077' ? 'scale(1.18)' : 'scale(1.02)',
            filter: filterStyle,
            imageRendering: era === '1999' ? 'pixelated' : 'auto',
          }}
        />
      )}

      {/* Era-specific atmospheric overlay */}
      {era === '1999' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 1px, transparent 1px, transparent 4px)',
            boxShadow: 'inset 0 0 36px rgba(0,0,0,0.65)',
          }}
        />
      )}

      {era === '2010' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 28%, rgba(18, 6, 36, 0.35) 100%)',
          }}
        />
      )}

      {era === '2077' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(8, 5, 12, 0.96) 0%, rgba(12, 7, 19, 0.88) 44%, rgba(12, 7, 19, 0.32) 78%, rgba(8, 5, 12, 0.55) 100%), linear-gradient(180deg, rgba(8,5,12,0.45) 0%, transparent 30%, rgba(8,5,12,0.92) 100%)',
          }}
        />
      )}
    </div>
  );
};
