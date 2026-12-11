'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const timing = { ease: 'power2.out', immediateRender: false };

/** Bind one finite, replayable timeline to each server-rendered campaign group. */
export default function CampaignMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const played = useRef(new Set<string>());

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const root = scope.current;
      if (!root) return;
      const muted = getComputedStyle(root).getPropertyValue('--jrv-muted').trim();
      const disposers: (() => void)[] = [];

      for (const group of root.querySelectorAll<HTMLElement>('[data-campaign-motion-group]')) {
        const key = group.dataset.campaignMotionGroup;
        const replay = group.querySelector<HTMLButtonElement>('[data-campaign-replay]');
        if (!key || !replay) continue;

        const find = (part: string) => [...group.querySelectorAll<HTMLElement | SVGElement>('[data-campaign-' + part + ']')];
        const numbers = find('number');
        const restoreNumbers = () => {
          for (const number of numbers) number.textContent = number.dataset.campaignNumber!;
        };
        const timeline = gsap.timeline({
          paused: true,
          onComplete: () => {
            restoreNumbers();
            group.dataset.campaignMotionState = 'settled';
          },
        });

        // Only the aria-hidden copy counts up. Formatting, dimensions and
        // the accessible label come from the original server-rendered value.
        numbers.forEach((number, index) => {
          const final = number.dataset.campaignNumber!;
          const value = Number.parseFloat(final);
          const decimals = final.split('.')[1]?.replace('%', '').length ?? 0;
          const sign = final.startsWith('+') ? '+' : '';
          const unit = final.endsWith('%') ? '%' : '';
          const counter = { value: 0 };
          const start = Math.min(index * 0.045, 0.23);
          timeline.fromTo(counter, { value: 0 }, {
            ...timing, value, duration: 0.85,
            onUpdate: () => { number.textContent = sign + counter.value.toFixed(decimals) + unit; },
          }, start);
          timeline.fromTo(number, { color: muted }, {
            ...timing, color: getComputedStyle(number).color, duration: 0.85, clearProps: 'color',
          }, start);
        });

        // Set start values at playback only. Chart lengths in the DOM remain
        // the final static geometry; fills grow from their respective origins.
        for (const [part, property, stagger] of [
          ['bar', 'scaleX', 0.075],
          ['column', 'scaleY', 0.025],
          ['connector', 'scaleY', 0.08],
          ['node', 'scale', 0.13],
        ] as const) {
          const targets = find(part);
          if (targets.length) timeline.fromTo(targets, { [property]: part === 'node' ? 0.75 : 0 }, {
            ...timing, [property]: 1, duration: 0.62, stagger, clearProps: 'transform',
          }, part === 'node' ? 0.2 : 0);
        }

        const arcs = find('arc');
        if (arcs.length) {
          const lengths = arcs.map(arc => arc.getAttribute('stroke-dasharray')!);
          timeline.set(arcs, { attr: { 'stroke-dasharray': '0 100' }, immediateRender: false }, 0);
          arcs.forEach((arc, index) => {
            timeline.to(arc, {
              ...timing, attr: { 'stroke-dasharray': lengths[index] }, duration: 0.68,
            }, index * 0.23);
          });
        }

        // Calendar cues progress in date order. Schematic cues follow the
        // markup's release/selection order, keeping every label stationary.
        const marks = find('calendar-mark');
        if (marks.length) {
          timeline.set(marks, { scaleX: 0, immediateRender: false }, 0);
          timeline.to(marks, {
            ...timing, scaleX: 1, duration: 0.3, stagger: 0.038, clearProps: 'transform',
          }, 0);
        }

        const steps = [...group.querySelectorAll('[data-campaign-step], [data-campaign-wireframe]')];
        if (steps.length) {
          timeline.set(steps, { '--jrv-campaign-cue': 0, immediateRender: false }, 0);
          timeline.to(steps, {
            ...timing, '--jrv-campaign-cue': 1, duration: 0.42, stagger: 0.17,
            clearProps: '--jrv-campaign-cue',
          }, 0);
        }

        const play = () => {
          observer?.disconnect();
          played.current.add(key);
          group.dataset.campaignMotionState = 'playing';
          timeline.restart();
        };
        const observer: IntersectionObserver | null = typeof IntersectionObserver === 'undefined' ? null :
          new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting) && !played.current.has(key)) play();
          }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

        if (!played.current.has(key)) observer?.observe(group);
        replay.hidden = false;
        replay.addEventListener('click', play);
        disposers.push(() => {
          observer?.disconnect();
          replay.removeEventListener('click', play);
          replay.hidden = true;
          restoreNumbers();
          delete group.dataset.campaignMotionState;
        });
      }

      // matchMedia reverts GSAP-owned styles/attributes. Text updates and
      // native listeners belong to this wrapper and are restored here.
      return () => disposers.forEach(dispose => dispose());
    }, scope.current ?? undefined);
    return () => media.revert();
  }, { scope });

  return <div ref={scope} className="jrv2-wrap jrv2-campaign-layout">{children}</div>;
}
