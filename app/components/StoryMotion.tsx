'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RotateCcw } from 'lucide-react';
import './story-motion.css';

gsap.registerPlugin(useGSAP);

type Props = {
  story: string;
  replayLabel: string;
  children: ReactNode;
  simultaneous?: boolean;
  stepDelay?: number;
  selection?: number | string;
  surface?: 'homepage' | 'project';
};

/** Animate only the decorative cues in an otherwise complete story. */
export default function StoryMotion({ story, replayLabel, children, simultaneous, stepDelay = 0.19, selection, surface = 'homepage' }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const played = useRef(false);
  const previousSelection = useRef(selection);
  const project = surface === 'project';
  const state = project ? 'data-project-story-state' : 'data-home-story-state';

  useGSAP(() => {
    const panel = scope.current;
    const button = replay.current;
    if (!panel || !button) return;
    const selectionChanged = previousSelection.current !== selection;
    previousSelection.current = selection;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cues = panel.querySelectorAll(project ? '[data-project-story-cue]' : '[data-home-story-cue]');
      if (!cues.length) return;

      // The cues start from their static state until the viewport or a user
      // action triggers playback. Copy, labels and focus targets stay put.
      const timeline = gsap.timeline({
        paused: true,
        onComplete: () => { panel.setAttribute(state, 'settled'); },
      });
      const packet = panel.querySelector<HTMLElement>('[data-home-story-packet]');
      const interval = packet ? 0.4 : simultaneous ? 0 : stepDelay;
      timeline.set(cues, { '--jrv-story-progress': 0, immediateRender: false });
      timeline.to(cues, {
        '--jrv-story-progress': 1,
        duration: 0.46,
        ease: 'power2.out',
        stagger: interval,
        clearProps: '--jrv-story-progress',
      });

      if (packet) {
        // Follow the labelled stages in DOM order. Measuring on playback keeps
        // the same handoffs on horizontal and stacked layouts.
        const position = (cue: Element, axis: 'x' | 'y') => {
          const anchor = cue.getBoundingClientRect();
          const layer = packet.offsetParent?.getBoundingClientRect();
          if (axis === 'x') return anchor.left - (layer?.left ?? 0);
          return anchor.top + anchor.height / 2 - (layer?.top ?? 0);
        };
        timeline.set(packet, {
          x: () => position(cues[0], 'x'), y: () => position(cues[0], 'y'),
          opacity: 1, '--jrv-packet-colour': 'var(--jrv-teal)', immediateRender: false,
        }, 0);
        cues.forEach((cue, index) => {
          if (index === 0) return;
          timeline.to(packet, {
            x: () => position(cue, 'x'), y: () => position(cue, 'y'),
            duration: interval - 0.09, ease: 'power1.inOut',
          }, index * interval - (interval - 0.09));
        });
        timeline.set(packet, { '--jrv-packet-colour': 'var(--jrv-ember)' }, (cues.length - 1) * interval);
        timeline.to(packet, {
          opacity: 0, duration: 0.2, clearProps: 'transform,opacity,--jrv-packet-colour',
        }, (cues.length - 1) * interval + 0.26);
      }

      let observer: IntersectionObserver | undefined;
      const play = () => {
        observer?.disconnect();
        played.current = true;
        panel.setAttribute(state, 'playing');
        if (packet) timeline.invalidate();
        timeline.restart();
      };

      button.hidden = false;
      button.addEventListener('click', play);
      if (selectionChanged) {
        play();
      } else if (!played.current && typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(entries => {
          if (entries.some(entry => entry.isIntersecting) && !played.current) play();
        }, { threshold: 0.15 });
        observer.observe(panel);
      }

      return () => {
        observer?.disconnect();
        button.removeEventListener('click', play);
        button.hidden = true;
        panel.removeAttribute(state);
      };
    });

    return () => media.revert();
  }, { scope, dependencies: [selection, project, simultaneous, stepDelay, state], revertOnUpdate: true });

  return <div ref={scope}
    id={project ? 'project-story-' + story : undefined}
    className={project ? 'jrv-project-story' : 'jrv2-home-story'}
    data-home-story={project ? undefined : story}
    data-project-story={project ? story : undefined}>
    {children}
    <button ref={replay} type="button" className={project ? 'jrv-story-replay' : 'jrv-story-replay jrv2-home-story-replay'} aria-label={replayLabel} hidden>
      <RotateCcw size={16} aria-hidden="true"/> Replay
    </button>
  </div>;
}
