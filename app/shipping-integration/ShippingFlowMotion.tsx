'use client';

import { useRef, type ReactNode } from 'react';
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
 * The once-only, scoped highlight preserves the static reduced-motion view.
 */
export default function ShippingFlowMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const root = scope.current;
      if (!root) return;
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
      return () => {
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
    </div>
  );
}
