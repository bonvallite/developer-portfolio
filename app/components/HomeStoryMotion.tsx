'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RotateCcw } from 'lucide-react';

gsap.registerPlugin(useGSAP);

type Props = {
  story: string;
  replayLabel: string;
  children: ReactNode;
  simultaneous?: boolean;
  selection?: number;
};

/** Animate only the decorative cues in an otherwise complete homepage story. */
export default function HomeStoryMotion({ story, replayLabel, children, simultaneous, selection }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const played = useRef(false);
  const previousSelection = useRef(selection);

  useGSAP(() => {
    const panel = scope.current;
    const button = replay.current;
    if (!panel || !button) return;
    const selectionChanged = previousSelection.current !== selection;
    previousSelection.current = selection;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cues = panel.querySelectorAll('[data-home-story-cue]');
      if (!cues.length) return;

      // The cues start from their static state until the viewport or a user
      // action triggers playback. Copy, labels and focus targets stay put.
      const timeline = gsap.timeline({
        paused: true,
        onComplete: () => { panel.dataset.homeStoryState = 'settled'; },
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
        panel.dataset.homeStoryState = 'playing';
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
        delete panel.dataset.homeStoryState;
      };
    });

    return () => media.revert();
  }, { scope, dependencies: [selection], revertOnUpdate: true });

  return <div ref={scope} className="jrv2-home-story" data-home-story={story}>
    {children}
    <button ref={replay} type="button" className="jrv2-home-story-replay" aria-label={replayLabel} hidden>
      <RotateCcw size={16} aria-hidden="true"/> Replay
    </button>
  </div>;
}
