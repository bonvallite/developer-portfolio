'use client';

import { useRef, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// This page-local enhancement is the only first-stage use of ScrollTrigger.
// Registering it does not install smooth scrolling or touch-wheel interception.
gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Explain how three conceptual services contribute to the final checkout
 * decision. The content and arrow connectors render fully visible in SSR:
 * GSAP only adds a brief sequential highlight when the diagram enters view.
 *
 * ScrollTrigger is scoped and used once, with an explicit Replay button for
 * readers who want to see the path again. 4 Dec: defer fromTo start values
 * until playback (immediateRender:false), preserve readable connectors and
 * remove brightness filters. Explicit replay consumes the once-only trigger.
 * Reduced-motion users see the full
 * static diagram and no replay control. None of this performs a rate lookup,
 * changes checkout, accesses private client configuration or sends analytics.
 */
export default function ShippingFlowMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const replay = useRef<(() => void) | null>(null);
  const replayButton = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const root = scope.current;
      const button = replayButton.current;
      if (!root || !button) return;
      const services = root.querySelectorAll<HTMLElement>('.shipping-story-system');
      const connectors = root.querySelectorAll<HTMLElement>('.shipping-story-flow-line span');
      const outcome = root.querySelector<HTMLElement>('.shipping-story-result');
      if (services.length === 0 || !outcome) return;

      const sequence = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
      sequence.fromTo(
        services,
        { y: 6 },
        { y: 0, stagger: 0.12, duration: 0.3,
          immediateRender: false, clearProps: 'transform' }
      );
      if (connectors.length) {
        sequence.fromTo(
          connectors,
          { scaleY: 0.7, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.24, stagger: 0.06,
            immediateRender: false, clearProps: 'transform,transformOrigin' },
          '-=0.12'
        );
      }
      sequence.fromTo(
        outcome,
        { scale: 0.985 },
        { scale: 1, duration: 0.3, immediateRender: false,
          clearProps: 'transform' },
        '-=0.05'
      );

      const trigger = ScrollTrigger.create({
        trigger: root, start: 'top 80%', once: true,
        onEnter: () => sequence.restart(),
      });
      replay.current = () => {
        trigger.kill();
        sequence.restart();
      };
      // The native control becomes reachable once the timeline can respond.
      button.hidden = false;
      return () => {
        button.hidden = true;
        replay.current = null;
        trigger.kill();
        sequence.kill();
      };
    });
    return () => media.revert();
  }, { scope });

  return (
    <div ref={scope} className="shipping-story-architecture" role="group"
      aria-label="Conceptual flow from Recharge, Zapiet and Shopify into a final checkout rate">
      {children}
      <div className="shipping-story-motion-controls">
        <button ref={replayButton} type="button" className="shipping-story-replay" hidden
          onClick={() => replay.current?.()}>
          <RotateCcw size={15} aria-hidden="true"/> Replay the rate decision
        </button>
      </div>
    </div>
  );
}
