'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Official React hook. Register when this homepage-only client module loads;
// it adds no third-party analytics script, new network call or optional plugin.
gsap.registerPlugin(useGSAP);

type Props = { children: ReactNode };

/**
 * Progressive, non-essential GSAP enhancement of the homepage hero.
 *
 * Preserve the exact jrv2-hero-copy class: responsive CSS and browser tests
 * use it. Children remain fully server-rendered and visible before hydration.
 * 4 Dec: keep the H1 and keyboard skip destination stationary. Only the
 * lead receives a small, finite transform; no initial blank heading is possible.
 *
 * The hook scopes selector access and reverts tweens on unmount; matchMedia
 * handles users who change their reduced-motion preference during a session.
 * Leave native scrolling, links, and focus alone. ScrollTrigger is not used.
 */
export default function GsapHeroMotion({ children }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  // A preference change may cancel this entrance, never restart it on the same mount.
  const played = useRef(false);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const container = scope.current;
      if (!container) return;
      // Explicitly local selectors; no cross-page or global element motion.
      const targets = container.querySelectorAll<HTMLElement>('.jrv2-hero-lead');
      if (targets.length === 0 || played.current) return;
      played.current = true;

      gsap.fromTo(
        targets,
        { y: 6 },
        {
          y: 0,
          duration: 0.32,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform',
        }
      );
    });

    // Revert matchMedia handlers and inline transforms on route unmount.
    return () => media.revert();
  }, { scope });

  return <div ref={scope} className="jrv2-hero-copy">{children}</div>;
}
