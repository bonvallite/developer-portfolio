'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import './consent-manager.css';
import { reportPortfolioClick } from './portfolio-intent-events';

// Optional analytics are OFF until the visitor explicitly accepts.
// The choice is stored only in this browser. This manager does not collect
// contact forms, customer records or session recordings by itself.
// Explicit portfolio link markers can produce fixed, non-PII click-intent
// events through GTM only after consent. No clicks are confirmed enquiries.
// The first-visit notice is compact and in normal document flow at every size.
// After either decision the notice disappears. A non-floating footer control
// allows deliberate preference changes in the same footer, never over content.
// Escape dismisses without choosing; only a deliberate reopen moves focus to
// the footer panel and restores it to the footer control on closing.
// Initial notice markup is rendered before hydration to reserve its actual
// mobile height. A fixed, local-only script hides this initial notice before
// paint if a stored decision exists. The script controls visibility only;
// the existing effect remains the sole initial consent-state authority.
// Reversing an accepted choice reloads because already-loaded vendor scripts
// cannot be reliably unloaded in a running document.
const storageKey = 'jrv-optional-analytics-consent-v1';
// This literal reads the existing localStorage key only; it neither sets a
// preference nor activates analytics. No user input is interpolated.
const initialVisibilityScript = "try{var v=localStorage.getItem('jrv-optional-analytics-consent-v1');if(v==='accepted'||v==='rejected'){document.currentScript.parentElement.setAttribute('data-jrv-resolved','true')}}catch(e){}";
type Choice = 'loading' | 'unresolved' | 'accepted' | 'rejected';
type ClarityQueue = ((...args: unknown[]) => void) & { q?: unknown[][] };
type TrackingWindow = Window & {
  dataLayer?: unknown[];
  clarity?: ClarityQueue;
};

function enableExternalAnalytics() {
  const w = window as TrackingWindow;
  if (!document.querySelector('script[data-jrv-analytics="gtm"]')) {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.dataset.jrvAnalytics = 'gtm';
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KVJVH4VM';
    document.head.appendChild(script);
  }
  if (!document.querySelector('script[data-jrv-analytics="clarity"]')) {
    if (!w.clarity) {
      const stub: ClarityQueue = (...args: unknown[]) => {
        stub.q = stub.q || [];
        stub.q.push(args);
      };
      stub.q = [];
      w.clarity = stub;
    }
    const script = document.createElement('script');
    script.async = true;
    script.dataset.jrvAnalytics = 'clarity';
    script.src = 'https://www.clarity.ms/tag/zekmhvjftc';
    document.head.appendChild(script);
  }
}

// The unlisted reading page has no optional analytics or consent controls.
// Do not mount the tracker or read/write a stored choice there, even when
// a visitor opted in elsewhere. A fresh document is required if a client
// transition enters this route with vendor scripts already loaded.
export default function ConsentManager() {
  const pathname = usePathname();
  const informationOnly = pathname === '/FengShui';
  useEffect(() => {
    if (informationOnly && document.querySelector('script[data-jrv-analytics], script[src*="/_vercel/insights/script"]')) {
      window.location.reload();
    }
  }, [informationOnly]);
  return informationOnly ? null : <PortfolioConsentManager />;
}

function PortfolioConsentManager() {
  const [choice, setChoice] = useState<Choice>('loading');
  const [open, setOpen] = useState(true);
  const [manual, setManual] = useState(false);
  const [footerTarget, setFooterTarget] = useState<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const settingsRef = useRef<HTMLButtonElement>(null);
  const focusOnReopen = useRef(false);
  const restoreFocusOnClose = useRef(false);

  useEffect(() => {
    // Delegation covers server-rendered links and client-side route transitions
    // without turning every portfolio page into a client component. Never read
    // link hrefs or submitted text: mailto URLs may contain visitor messages.
    const onTrackedClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[data-jrv-track]');
      if (link) reportPortfolioClick(link);
    };
    document.addEventListener('click', onTrackedClick, true);
    return () => document.removeEventListener('click', onTrackedClick, true);
  }, []);

  useEffect(() => {
    let previous: string | null = null;
    try { previous = window.localStorage.getItem(storageKey); } catch { /* Storage may be blocked. */ }
    const stored: Choice = previous === 'accepted' ? 'accepted' : previous === 'rejected' ? 'rejected' : 'unresolved';
    setChoice(stored);
    setOpen(stored === 'unresolved');
    setFooterTarget(document.getElementById('jrv-privacy-footer'));
  }, []);

  useEffect(() => {
    if (choice === 'accepted') enableExternalAnalytics();
  }, [choice]);

  useEffect(() => {
    // Never jump a first-visit reader to the footer. Only an intentional
    // footer interaction moves focus into the panel or restores it on close.
    if (open && manual && focusOnReopen.current) {
      focusOnReopen.current = false;
      headingRef.current?.focus();
    } else if (!open && restoreFocusOnClose.current) {
      restoreFocusOnClose.current = false;
      settingsRef.current?.focus();
    }
  }, [open, manual]);

  function togglePreferences() {
    if (open && manual) {
      restoreFocusOnClose.current = true;
      setOpen(false);
    } else {
      // If the first-visit panel is still open, move it to the footer only
      // when the visitor explicitly asks for settings there.
      focusOnReopen.current = true;
      setManual(true);
      setOpen(true);
    }
  }

  function dismissWithoutConsent() {
    // Escape changes only panel visibility, never the consent decision.
    // A visitor who has not opted in must remain untracked.
    restoreFocusOnClose.current = manual;
    setOpen(false);
  }

  function choose(value: 'accepted' | 'rejected') {
    try { window.localStorage.setItem(storageKey, value); } catch { /* Respect blocked storage. */ }
    if (choice === 'accepted' && value === 'rejected') {
      // Opt-out starts a clean document, rather than claiming that embedded
      // third-party scripts and provider cookies have been fully removed.
      window.location.reload();
      return;
    }
    restoreFocusOnClose.current = manual;
    setChoice(value);
    setOpen(false);
  }

  const panel = open && <section id="jrv-consent-panel" className="jrv-consent" data-consent-loading={choice === "loading" ? "true" : undefined} aria-labelledby="jrv-consent-title" aria-describedby="jrv-consent-description" onKeyDown={event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        dismissWithoutConsent();
      }
    }}>
      <div><h2 ref={headingRef} id="jrv-consent-title" tabIndex={-1}>Your privacy. Your choice.</h2><p id="jrv-consent-description">Optional analytics are off until you agree. Allowing them loads Google Tag Manager, Microsoft Clarity and Vercel Analytics, which may count enquiry-email, résumé and project clicks, not sent enquiries. The site works without analytics. <a href="/privacy">Read the privacy notice</a>.</p></div>
      <div className="jrv-consent-actions">
        <button type="button" disabled={choice === "loading"} onClick={() => choose('rejected')}>Reject optional</button>
        <button type="button" className="jrv-consent-accept" disabled={choice === "loading"} onClick={() => choose('accepted')}>Allow analytics</button>
      </div>
    </section>;

  return <div className="jrv-consent-bootstrap" suppressHydrationWarning>
    {/* Reserve the initial notice height before hydration; the constant local
        visibility check hides it before paint for either saved choice. */}
    <script dangerouslySetInnerHTML={{ __html: initialVisibilityScript }} />
    {choice === 'accepted' && <Analytics />}
    {!manual && panel}
    {/* A portal keeps one consent authority and puts settings after page
        content. Deliberate reopening renders the same panel in this footer. */}
    {footerTarget && createPortal(<>
      {manual && panel}
      <button ref={settingsRef} type="button" className="jrv-consent-settings" disabled={choice === "loading"} onClick={togglePreferences} aria-label="Change analytics privacy choices" aria-controls="jrv-consent-panel" aria-expanded={open && manual}>Privacy choices</button>
    </>, footerTarget)}
  </div>;
}
