import Link from 'next/link';
import type { Metadata } from 'next';
import CampaignCaseStudy from '../../components/CampaignCaseStudy';
import '../../cinematic-home.css';

// Dedicated commercial case study. Production indexing requires an approved
// merge; Vercel previews remain noindex. The shared story is not a live shop.
// The article contains a compact introductory header and five chapter sections;
// the full article is not the hero. Preserve the existing homepage anchor.
// The brand link derives its accessible name from the visible text.
const isVercelPreview = process.env.VERCEL_ENV === 'preview';
const title = 'Shopify Black Friday Campaign Case Study';
const description = 'A single-range Shopify Black Friday campaign: curated templates, subscriber acquisition, Markets and catalogue rollouts, conversion and sales results.';
export const metadata: Metadata = {
  title,
  description,
  robots: { index: !isVercelPreview, follow: !isVercelPreview },
  alternates: { canonical: '/projects/black-friday-case-study' },
  openGraph: { title, description, url: 'https://www.jrvallite.com/projects/black-friday-case-study', type: 'article' },
};

export default function BlackFridayCaseStudyPage() {
  return (
    <main className="jrv2-page jrv2-campaign-page">
      <a className="jrv2-skip" href="#jrv2-campaign-title">Skip to case study</a>
      <nav className="jrv2-wrap jrv2-campaign-page-nav" aria-label="Portfolio navigation">
        <Link className="jrv2-campaign-brand" href="/"><strong>JRV <span aria-hidden="true">/</span></strong><span>Developer portfolio</span></Link>
        <div className="jrv2-campaign-page-links">
        <Link className="jrv2-campaign-link" href="/#black-friday-case-study">Back to portfolio</Link>
        <Link className="jrv2-campaign-link" href="/ecommerce-management">Ecommerce management</Link>
        </div>
      </nav>
      <article className="jrv2-section jrv2-campaign" id="black-friday-case-study" aria-labelledby="jrv2-campaign-title">
        <CampaignCaseStudy standalone />
      </article>
    </main>
  );
}
