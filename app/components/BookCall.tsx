import { ArrowUpRight } from 'lucide-react';

export default function BookCall({ href, className }: { href?: string; className: string }) {
  return href ? (
    <a className={className} href={href}>Book a free 15-minute call <ArrowUpRight size={16} aria-hidden="true" /></a>
  ) : (
    <button className={className} type="button" disabled aria-label="Book a free 15-minute call (booking link unavailable)">Book a free 15-minute call</button>
  );
}
