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
  selection?: number | string;
  surface?: 'homepage' | 'project';
};

/** Animate only the decorative cues in an otherwise complete story. */
export default function StoryMotion({ story, replayLabel, children, simultaneous, selection, surface = 'homepage' }: Props) {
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
      timeline.set(cues, { '--jrv-story-progress': 0, immediateRender: false });
      timeline.to(cues, {
        '--jrv-story-progress': 1,
        duration: 0.46,
        ease: 'power2.out',
        stagger: simultaneous ? 0 : 0.19,
        clearProps: '--jrv-story-progress',
      });

      let observer: IntersectionObserver | undefined;
      const play = () => {
        observer?.disconnect();
        played.current = true;
        panel.setAttribute(state, 'playing');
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
  }, { scope, dependencies: [selection, project, simultaneous, state], revertOnUpdate: true });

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
