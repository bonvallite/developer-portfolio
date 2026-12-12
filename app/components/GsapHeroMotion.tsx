'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RotateCcw } from 'lucide-react';

// Official React hook. Register when this homepage-only client module loads;
// it adds no third-party analytics script, new network call or optional plugin.
gsap.registerPlugin(useGSAP);

type Props = { children: ReactNode };

/**
 * Progressive, non-essential GSAP enhancement of the homepage hero.
 *
 * Preserve the exact jrv2-hero-copy class: responsive CSS and browser tests
 * use it. Children remain fully server-rendered and visible before hydration.
 * Move only the experience text, the two heading phrases and the short lead.
 * The heading container, skip destination and focus outlines stay in place.
 *
 * The hook scopes selector access and reverts tweens on unmount; matchMedia
 * handles users who change their reduced-motion preference during a session.
 * Leave native scrolling, links, and focus alone. ScrollTrigger is not used.
 */
export default function GsapHeroMotion({ children }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  // Switching motion back on never repeats an entrance that already started.
  const played = useRef(false);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const container = scope.current;
      const button = replay.current;
      if (!container || !button) return;

      const phrases = container.querySelectorAll('[data-hero-phrase]');
      const lead = container.querySelector('.jrv2-hero-lead');
      if (!phrases.length || !lead) return;

      // Delay start values until playback. The complete copy stays opaque.
      const timeline = gsap.timeline({
        paused: true,
        defaults: { y: 0, ease: 'power2.out', immediateRender: false, clearProps: 'transform' },
      });
      timeline.fromTo(phrases, { y: 8 }, { duration: 0.5, stagger: 0.1 });
      timeline.fromTo(lead, { y: 6 }, { duration: 0.32 }, 0.29);

      let observer: IntersectionObserver | undefined;
      const play = () => {
        observer?.disconnect();
        played.current = true;
        timeline.restart();
      };

      button.hidden = false;
      button.addEventListener('click', play);
      if (!played.current && typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(entries => {
          if (!played.current && entries.some(entry => entry.isIntersecting)) play();
        });
        observer.observe(container);
      }

      return () => {
        observer?.disconnect();
        button.removeEventListener('click', play);
        button.hidden = true;
      };
    });

    // Revert matchMedia handlers and inline transforms on route unmount.
    return () => media.revert();
  }, { scope });

  return <div ref={scope} className="jrv2-hero-copy">
    {children}
    <button ref={replay} type="button" className="jrv2-hero-replay"
      aria-label="Replay hero introduction" title="Replay hero introduction" hidden>
      <RotateCcw size={16} aria-hidden="true" />
    </button>
  </div>;
}
