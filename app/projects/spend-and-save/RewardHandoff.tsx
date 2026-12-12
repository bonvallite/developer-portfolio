'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Gift, RotateCcw } from 'lucide-react';

gsap.registerPlugin(useGSAP);

type Props = {
  gifts: { sku: string; label: string }[];
  committed: boolean;
  children: ReactNode;
};

export default function RewardHandoff({ gifts, committed, children }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const play = useRef<(() => void) | null>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const [motionReady, setMotionReady] = useState(false);
  const active = gifts.length > 0;

  useGSAP(() => {
    const panel = scope.current;
    if (!panel || !active) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let flip: typeof import('gsap/Flip').Flip | undefined;
      let disposed = false;
      let pending = false;
      const animate = () => {
        const rows = panel.querySelectorAll('[data-reward-order-line]');
        if (!rows.length) return;
        if (!flip) {
          pending = true;
          return;
        }
        animation.current?.progress(1).kill();
        // The compact cart preview retains its geometry after commit.
        // Shared Flip IDs match each eligible preview to its real demo row.
        const from = flip.getState(panel.querySelectorAll('[data-reward-cart-marker]'));
        animation.current = flip.from(from, {
          targets: rows, scale: true, clearProps: true,
          duration: 0.6, stagger: 0.08, ease: 'power2.inOut',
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
        // The confirmed order is usable if the optional animation fails to load.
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
  }, { scope, dependencies: [active], revertOnUpdate: true });

  useLayoutEffect(() => {
    if (committed) play.current?.();
    else {
      animation.current?.progress(1).kill();
      animation.current = null;
    }
  }, [committed]);

  return (
    <div ref={scope} className="ss-reward-handoff">
      {active && (
        <div className="ss-handoff-preview">
          <strong><Gift size={17} aria-hidden="true"/> Cart reward preview</strong>
          <div className="ss-handoff-markers">
            {gifts.map(({ sku, label }) => (
              <div key={sku} className="ss-handoff-chip" data-reward-cart-marker data-flip-id={sku}
                aria-hidden={committed || undefined}>
                <span>{label}</span><small>Eligible</small>
              </div>
            ))}
            {committed && <p className="ss-handoff-transferred">Confirmed in the order below.</p>}
          </div>
        </div>
      )}
      {children}
      {committed && gifts.map(({ sku, label }) => (
        <div key={sku} className="ss-order-row ss-gift" data-reward-order-line data-flip-id={sku}>
          <span>{label}</span><strong>FREE</strong>
        </div>
      ))}
      {committed && (
        <button type="button" className="jrv-story-replay ss-handoff-replay"
          hidden={!motionReady} onClick={() => play.current?.()}>
          <RotateCcw size={16} aria-hidden="true"/> Replay reward handoff
        </button>
      )}
    </div>
  );
}
