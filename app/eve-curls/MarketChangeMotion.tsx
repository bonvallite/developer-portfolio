'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { RotateCcw } from 'lucide-react';
import '../components/story-motion.css';
import './market-change-motion.css';

gsap.registerPlugin(useGSAP);

type Props = {
  previousMarket: string;
  currentMarket: string;
  fields: ReadonlyArray<{ label: string; previous: string; current: string }>;
};

export default function MarketChangeMotion({ previousMarket, currentMarket, fields }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const play = useRef<(() => void) | null>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const [motionReady, setMotionReady] = useState(false);

  useGSAP(() => {
    const panel = scope.current;
    if (!panel) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let flip: typeof import('gsap/Flip').Flip | undefined;
      let pending = false;
      let disposed = false;

      const animate = () => {
        if (!flip) {
          pending = true;
          return;
        }
        animation.current?.progress(1).kill();
        const markers = panel.querySelectorAll('[data-market-flip-marker]');
        if (!markers.length) return;

        // Measure the marker in the previous-value column, then restore its
        // destination before paint. Replay never changes the selected market.
        panel.dataset.marketFlipOrigin = '';
        const from = flip.getState(markers);
        delete panel.dataset.marketFlipOrigin;
        animation.current = flip.from(from, {
          duration: 0.5, ease: 'power2.inOut', scale: true, stagger: 0.09,
        });
      };

      play.current = animate;
      void import('gsap/Flip').then(({ Flip }) => {
        if (disposed) return;
        gsap.registerPlugin(Flip);
        flip = Flip;
        setMotionReady(true);
        if (pending) animate();
      }, () => {
        // The comparison and market controls remain usable without Flip.
      });

      return () => {
        disposed = true;
        play.current = null;
        animation.current?.progress(1).kill();
        animation.current = null;
        setMotionReady(false);
      };
    });
    return () => media.revert();
  }, { scope });

  useLayoutEffect(() => {
    play.current?.();
  }, [previousMarket, currentMarket]);

  return (
    <div className="markets-changes" ref={scope}>
      <div className="markets-changes-header">
        <h4 aria-live="polite" aria-atomic="true">{previousMarket} → {currentMarket}</h4>
        <button type="button" className="jrv-story-replay" hidden={!motionReady}
          onClick={() => play.current?.()}>
          <RotateCcw size={16} aria-hidden="true" /> Replay market changes
        </button>
      </div>
      <dl className="markets-changes-grid">
        {fields.map(({ label, previous, current }) => (
          <div className="markets-change" key={label}>
            <dt>{label}</dt>
            <dd className="markets-change-values">
              {previous === current ? (
                <span className="markets-change-unchanged"><small>Unchanged</small>{current}</span>
              ) : (
                <>
                  <span className="markets-change-marker" data-market-flip-marker aria-hidden="true" />
                  <span><small>Previous</small>{previous}</span>
                  <span><small>Current</small>{current}</span>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
