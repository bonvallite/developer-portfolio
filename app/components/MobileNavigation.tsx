'use client';

import { useRef, type ReactNode, type MouseEvent, type KeyboardEvent, type FocusEvent } from 'react';

/**
 * Non-modal navigation disclosure, not an ARIA menu or modal dialog.
 * Native details/summary and server-rendered links remain operable without JS.
 * Hydrated behaviour closes on Escape, departure of focus, or ordinary link
 * activation. Modified clicks keep normal browser new-tab behaviour.
 */
export default function MobileNavigation({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  function onKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== 'Escape' || !menu.current?.open) return;
    event.preventDefault();
    event.stopPropagation();
    menu.current.open = false;
    summary.current?.focus();
  }

  function onBlur(event: FocusEvent<HTMLDetailsElement>) {
    // Do not close between the summary and a link, or during an unknown
    // browser/window focus transition. Never trap focus in this disclosure.
    if (event.relatedTarget instanceof Node &&
        !event.currentTarget.contains(event.relatedTarget)) {
      event.currentTarget.open = false;
    }
  }

  function onClick(event: MouseEvent<HTMLDetailsElement>) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
        !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('nav a[href]');
    if (!link || !menu.current?.open || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    menu.current.open = false;

    // Preserve the native fragment/history behaviour. Programmatically focus
    // the real destination (not a new tab stop) so keyboard users continue
    // in the selected section, rather than inside a now-hidden disclosure.
    if (href?.startsWith('#') && href.length > 1) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        return;
      }
    }
    // For route navigation, avoid stranded focus until the next page renders.
    summary.current?.focus({ preventScroll: true });
  }

  return <details ref={menu} className="jrv2-mobile-menu" onKeyDown={onKeyDown} onBlur={onBlur} onClick={onClick}>
    <summary ref={summary}>Menu <span aria-hidden="true">☰</span></summary>
    {children}
  </details>;
}
