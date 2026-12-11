'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

/**
 * Progressive enhancement for the shared anonymised campaign performance story.
 * Homepage and dedicated page each mount their own scoped owner; no global state.
 * All numerical labels, bars and journey text have a complete static SSR state.
 * Historical hero phases, subscriber paths and rollout inputs use independent
 * groups; these explain campaign architecture, not live offers or sign-up logic.
 * Period shares, growth and form-rate comparisons use the horizontal bar
 * contract. Daily indexed columns use bottom-origin vertical transforms.
 * Only decorative fills, markers and connector strokes animate; never animate the metric text
 * or hide it. Observe each figure independently, once per mount. Replay is
 * local to that figure, optional, and unavailable without motion support.
 * The media context owns timelines; its cleanup removes observers/listeners
 * and restores the full static chart when reduced motion is selected.
 */
export default function CampaignMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const played = useRef(new Set<string>());

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const root = scope.current;
      if (!root) return;
      const disposers: (() => void)[] = [];
      for (const group of root.querySelectorAll<HTMLElement>('[data-campaign-motion-group]')) {
        const key = group.dataset.campaignMotionGroup;
        const replay = group.querySelector<HTMLButtonElement>('[data-campaign-replay]');
        if (!key || !replay) continue;
        const bars = group.querySelectorAll<HTMLElement>('[data-campaign-bar]');
        const columns = group.querySelectorAll<HTMLElement>('[data-campaign-column]');
        const nodes = group.querySelectorAll<HTMLElement>('[data-campaign-node]');
        const connectors = group.querySelectorAll<SVGElement>('[data-campaign-connector]');
        const timeline = gsap.timeline({
          paused: true,
          onComplete: () => { group.dataset.campaignMotionState = 'settled'; },
        });
        // Defer start values until play. No layout, width or text mutations.
        if (bars.length) timeline.fromTo(bars, { scaleX: 0.16 }, {
          scaleX: 1, duration: 0.68, ease: 'power2.out', stagger: 0.09,
          immediateRender: false, clearProps: 'transform',
        });
        // Daily columns use a short stagger across all 30 dates. Values and
        // chart geometry are never changed; reduced motion reverts transforms.
        if (columns.length) timeline.fromTo(columns, { scaleY: 0.16 }, {
          scaleY: 1, duration: 0.64, ease: 'power2.out', stagger: 0.025,
          immediateRender: false, clearProps: 'transform',
        });
        // Connectors are decorative and retain their full shape without JS.
        if (connectors.length) timeline.fromTo(connectors, { scaleY: 0.35 }, {
          scaleY: 1, duration: 0.32, ease: 'power2.out', stagger: 0.08,
          immediateRender: false, clearProps: 'transform',
        });
        if (nodes.length) timeline.fromTo(nodes, { scale: 0.75 }, {
          scale: 1, duration: 0.42, ease: 'power2.out', stagger: 0.18,
          immediateRender: false, clearProps: 'transform',
        });
        const play = () => {
          played.current.add(key);
          group.dataset.campaignMotionState = 'playing';
          timeline.restart();
        };
        const observer: IntersectionObserver | null = typeof IntersectionObserver === 'undefined' ? null :
          new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer?.disconnect();
            if (!played.current.has(key)) play();
          }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
        if (!played.current.has(key)) observer?.observe(group);
        replay.hidden = false;
        replay.addEventListener('click', play);
        disposers.push(() => {
          observer?.disconnect();
          replay.removeEventListener('click', play);
          replay.hidden = true;
          delete group.dataset.campaignMotionState;
        });
      }
      return () => disposers.forEach(dispose => dispose());
    }, scope.current ?? undefined);
    return () => media.revert();
  }, { scope });

  return <div ref={scope} className="jrv2-wrap jrv2-campaign-layout">{children}</div>;
}
