import type { Metadata } from 'next';

// Server-only metadata wrapper keeps the interactive case-study page client-side
// without leaking internal theme source, customer details, or tracking data.
// The root title template supplies the JRV suffix once; this public case study is indexable.
export const metadata: Metadata = {
  title: 'Custom Shopify Storefront Engineering',
  description: 'Explore a fictional interactive demonstration of Figma-led Shopify theme engineering, Liquid sections, mega navigation, product pages, and delivery UX.',
  alternates: { canonical: '/projects/storefront-engineering' },
  robots: { index: true, follow: true },
};
export default function Layout({children}:{children:React.ReactNode}){return children;}
