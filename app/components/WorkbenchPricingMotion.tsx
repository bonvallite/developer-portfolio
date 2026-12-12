'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Boxes, RotateCcw, ShoppingBag } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export type PricingContext = 'retail' | 'b2b';

type Props = {
  pricing: PricingContext;
  onPricingChange: (pricing: PricingContext) => void;
  children: ReactNode;
};

/** The React selection owns prices and pressed states. Flip owns presentation. */
export default function WorkbenchPricingMotion({ pricing, onPricingChange, children }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const play = useRef<(() => void) | null>(null);
  const previousPricing = useRef(pricing);

  useGSAP(() => {
    const panel = scope.current;
    const button = replay.current;
    if (!panel || !button) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = panel.querySelectorAll('[data-pricing-flip]');
      let flip: typeof import('gsap/Flip').Flip | undefined;
      let pending = false;
      let disposed = false;

      const animate = () => {
        if (!flip) {
          pending = true;
          return;
        }
        flip.killFlipsOf(targets);
        const selected = panel.dataset.pricingLayout === 'retail' ? 'retail' : 'b2b';
        // Measure the opposite CSS layout synchronously, then restore the
        // selected layout before paint. Replay keeps the selected pricing,
        // text, and focus intact and uses the current viewport geometry.
        panel.dataset.pricingLayout = selected === 'retail' ? 'b2b' : 'retail';
        const from = flip.getState(targets);
        panel.dataset.pricingLayout = selected;
        flip.from(from, { duration: 0.45, ease: 'power2.inOut', scale: true });
      };

      play.current = animate;
      // The initial homepage and reduced-motion visitors need no Flip chunk.
      void import('gsap/Flip').then(({ Flip }) => {
        if (disposed) return;
        gsap.registerPlugin(Flip);
        flip = Flip;
        button.hidden = false;
        button.addEventListener('click', animate);
        if (pending) animate();
      }).catch(() => {
        // The pricing switch remains usable if the optional chunk fails.
      });

      return () => {
        disposed = true;
        button.removeEventListener('click', animate);
        flip?.killFlipsOf(targets);
        button.hidden = true;
        play.current = null;
      };
    });
    return () => media.revert();
  }, { scope });

  useLayoutEffect(() => {
    if (previousPricing.current === pricing) return;
    previousPricing.current = pricing;
    play.current?.();
  }, [pricing]);

  return (
    <div ref={scope} className="jrv2-lab-b2b" data-pricing-layout={pricing}
      aria-label="Fictional weight-based wholesale pricing simulator">
      <div className="jrv2-pricing-controls">
        <div className="jrv2-pricing-switch" role="group" aria-label="Fictional pricing context">
          <span className="jrv2-pricing-indicator" data-pricing-flip aria-hidden="true"/>
          <button type="button" aria-pressed={pricing === 'retail'} onClick={() => onPricingChange('retail')}>
            <ShoppingBag size={15} aria-hidden="true"/> Retail
          </button>
          <button type="button" aria-pressed={pricing === 'b2b'} onClick={() => onPricingChange('b2b')}>
            <Boxes size={15} aria-hidden="true"/> B2B
          </button>
        </div>
        <button ref={replay} type="button" className="jrv2-pricing-replay" title="Replay pricing transition"
          aria-label="Replay pricing transition" hidden>
          <RotateCcw size={16} aria-hidden="true"/>
        </button>
      </div>
      {children}
    </div>
  );
}
