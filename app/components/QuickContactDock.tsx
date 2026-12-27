'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';

// Only long case studies need a secondary floating enquiry prompt. The homepage,
// four service pages, privacy, résumé and unlisted reading routes already have purpose-built CTAs.
// The dock stays hidden until the visitor scrolls beyond the first screen so it
// never obscures hero copy or primary actions, especially on small devices.
// Hide it while the in-flow privacy footer is in view so preferences remain
// accessible without a competing contact overlay.
// No visitor inputs, server submissions or lead storage. The mailto link
// declares only fixed, consent-gated click-intent metadata (not a sent lead).
const handledRoutes = new Set([
  '/', '/shopify-developer', '/ecommerce-management', '/shopify-cro',
  '/shopify-app-development', '/privacy', '/FengShui',
]);

export default function QuickContactDock() {
  const pathname = usePathname() || '/';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Routes with their own contact actions require no dock listeners at all.
    if (handledRoutes.has(pathname) || pathname.startsWith('/resume')) {
      setVisible(false);
      return;
    }
    const footer = document.getElementById('jrv-privacy-footer');
    let frame: number | null = null;
    // Coalesce scroll, resize and footer-size notifications into one pending
    // frame. Read geometry before updating state; avoid a layout read for
    // each individual event, or while the first-screen threshold is unmet.
    const update = () => {
      frame = null;
      if (window.scrollY <= Math.max(560, window.innerHeight * 0.7)) {
        setVisible(false);
        return;
      }
      const bounds = footer?.getBoundingClientRect();
      const footerVisible = bounds && bounds.height > 0 && bounds.top < window.innerHeight && bounds.bottom > 0;
      setVisible(previous => previous === !footerVisible ? previous : !footerVisible);
    };
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // The footer can expand without a scroll when preferences are opened.
    const observer = footer && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (footer) observer?.observe(footer);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (!visible || handledRoutes.has(pathname) || pathname.startsWith('/resume')) return null;
  const subject = encodeURIComponent('Shopify project discussion | JRV');
  const body = encodeURIComponent('I found your work on ' + pathname + '.\n\nMy project or role:\nDesired outcome:\n');
  return <aside className="jrv-quick-dock" aria-label="Discuss a Shopify project">
    <div><strong>Have a similar challenge?</strong><span>Talk through the requirements.</span></div>
    <a href={'mailto:hello@jrvallite.com?subject=' + subject + '&body=' + body} data-jrv-track="email" data-jrv-intent="project" data-jrv-source="case_dock">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></a>
    <Link href="/#contact" className="jrv-quick-dock-secondary">Contact options</Link>
  </aside>;
}
