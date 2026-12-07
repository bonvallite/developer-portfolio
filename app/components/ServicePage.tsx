import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import './cinematic-service.css';

// 20 November: this shared route now uses the cinematic JRV service design.
// All four indexed service pages keep their SEO canonical and data model.
// 4 Dec 2026: editorial service summaries and a native process figure replace
// decorative nested cards. Preserve content, evidence, FAQs, and both email intents.
// Shared server-rendered service layout. Each route supplies distinct, evidence-led
// copy and links to existing case studies. Do not add personal-name SEO or unverified
// outcomes. Contact CTAs open fixed email drafts; project evidence links use existing routes.
// Keep the privacy notice accessible from service pages, not just the homepage.
// Project and hiring enquiries use separate fixed mailto templates. Only
// consent-gated, allowlisted intent/source markers enter the click counter;
// no visitor-entered text, role descriptions or mailto URLs enter analytics.
// Cross-link the other three service routes; omit the current route. WebPage and Service JSON-LD repeat visible route content and canonical paths;
// no invented provider identity, ratings, prices or commercial outcomes.
export type ServiceContent = {
  path: string;
  label: string;
  heading: string;
  lead: string;
  audience: string;
  // Optional editorial sections are server-rendered; omitted routes keep their existing layout.
  // A route can name its problem section to match the examples it publishes.
  challengesHeading?: string;
  challenges?: { title: string; description: string }[];
  deliverables?: { title: string; description: string }[];
  questions?: { question: string; answer: string }[];
  areas: { title: string; description: string }[];
  process: { title: string; description: string }[];
  evidence: { title: string; description: string; href: string }[];
};

export default function ServicePage({ content }: { content: ServiceContent }) {
  // Serialize JSON as inert script data, escaping HTML-significant characters.
  const canonical = `https://www.jrvallite.com${content.path}`;
  const webPageSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: content.heading,
    description: content.lead,
    '@id': canonical + '#webpage',
    url: canonical,
    isPartOf: {'@id':'https://www.jrvallite.com/#website'},
    mainEntity: {'@type':'Service','@id':canonical+'#service',name:content.heading,description:content.lead,url:canonical,serviceType:content.areas.map(area=>area.title)},
    relatedLink: content.evidence.map(item=>new URL(item.href,canonical).href),
  }).replace(/</g, '\\u003c');
  const enquiry = 'mailto:hello@jrvallite.com?subject=' +
    encodeURIComponent('Shopify project enquiry | JRV') + '&body=' +
    encodeURIComponent('I viewed ' + content.heading + '.\n\nBusiness or company (optional public URL):\nProject type:\nChallenge:\nScope and desired outcome:\nTimeline and budget range (optional):\n');
  // Static prompt only: unlike the homepage composer, neither mailto contains
  // visitor-entered information. The same message is used across service routes.
  const hiringEnquiry = 'mailto:hello@jrvallite.com?subject=' +
    encodeURIComponent('Shopify / ecommerce hiring enquiry | JRV') + '&body=' +
    encodeURIComponent('Company:\nRole title:\nResponsibilities:\nEmployment arrangement:\nNext step:\n');
  return (
    <main className="service-page jrv-svc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webPageSchema }} />
      <header className="container service-header"><span className="jrv-svc-wordmark">{'{JRV}'}</span>
        <Link href="/" className="service-back"><ArrowLeft size={17} /> Back to portfolio</Link>
        <a href={enquiry} className="button secondary" data-jrv-track="email" data-jrv-intent="project" data-jrv-source="service_page">Discuss a project <ArrowUpRight size={16} /></a>
      </header>
      <section className="container service-hero"><div className="jrv-svc-hero-grid" aria-hidden="true"/><div className="jrv-svc-hero-copy">
        <p className="jrv-svc-category">{content.label}</p>
        <h1>{content.heading}</h1>
        <p className="service-lead">{content.lead}</p>
        <p className="service-audience">{content.audience}</p>
        <div className="actions">
          <a href={enquiry} className="button primary" data-jrv-track="email" data-jrv-intent="project" data-jrv-source="service_page">Discuss a Shopify project <ArrowUpRight size={17} /></a>
          <a href={hiringEnquiry} className="button secondary" data-jrv-track="email" data-jrv-intent="hiring" data-jrv-source="service_page">Discuss a hiring role <ArrowUpRight size={17} /></a>
          <a href="#examples" className="jrv-svc-evidence-link">Review relevant work <ArrowRight size={17} /></a>
        </div></div>
        <figure className="jrv-svc-hero-art">
          <figcaption>Engineering process</figcaption>
          <ol className="jrv-svc-process">
            <li><strong>Understand</strong><p>Define the problem, requirements and scope.</p></li>
            <li><strong>Engineer</strong><p>Design and implement maintainable commerce systems.</p></li>
            <li><strong>Verify</strong><p>Check quality, document evidence and hand over changes.</p></li>
          </ol>
        </figure>
      </section>
      {content.challenges?.length ? <section className="container section service-section" aria-labelledby="service-challenges">
        <h2 id="service-challenges">{content.challengesHeading ?? 'Problems I solve'}</h2>
        <div className="service-card-grid">{content.challenges.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
      </section> : null}
      <section className="container section service-section" aria-labelledby="service-scope">
        <h2 id="service-scope">What this work covers</h2>
        <div className="service-card-grid">{content.areas.map(area => <article key={area.title}><h3>{area.title}</h3><p>{area.description}</p></article>)}</div>
      </section>
      {content.deliverables?.length ? <section className="container section service-section" aria-labelledby="service-deliverables">
        <h2 id="service-deliverables">What you can receive</h2>
        <p>Deliverables are agreed during scoping, based on your store, requirements and access.</p>
        <div className="service-card-grid">{content.deliverables.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
      </section> : null}
      <section className="service-stripe">
        <div className="container section service-section" aria-labelledby="service-approach">
          <h2 id="service-approach">From requirements to verified changes</h2>
          <div className="service-card-grid">{content.process.map((step, index) => <article key={step.title}><span className="overline">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div>
        </div>
      </section>
      <section id="examples" className="container section service-section" aria-labelledby="service-evidence">
        <h2 id="service-evidence">Related case studies and demonstrations</h2>
        <p className="service-disclaimer"><ShieldCheck size={18} aria-hidden="true"/> Public examples describe documented work or independent demonstrations. They do not expose confidential client configurations or promise specific commercial results.</p>
        <div className="service-card-grid">{content.evidence.map(item => <article key={item.href}><h3>{item.title}</h3><p>{item.description}</p><Link href={item.href}>Explore {item.title} <ArrowUpRight size={16} aria-hidden="true" /></Link></article>)}</div>
      </section>
      {/* Native disclosure controls work without client JavaScript or analytics.
          Questions are visible editorial content, not a promise of FAQ rich results. */}
      {content.questions?.length ? <section className="container section service-section" aria-labelledby="service-questions">
        <h2 id="service-questions">Frequently asked questions</h2>
        <div className="jrv-svc-faq">{content.questions.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      </section> : null}
      <nav className="container section service-section" aria-label="Explore other Shopify services">
        <h2>Related Shopify expertise</h2>
        <div className="service-card-grid">
          {[
            ['/shopify-developer','Shopify development'],
            ['/ecommerce-management','Ecommerce management'],
            ['/shopify-cro','Conversion rate optimisation'],
            ['/shopify-app-development','Custom apps and integrations'],
          ].filter(([href])=>href!==content.path).map(([href,label])=><Link key={href} href={href}>{label} <ArrowUpRight size={16} aria-hidden="true" /></Link>)}
        </div>
      </nav>
      {/* Keep merchant enquiries and recruitment distinct at the decision point.
          These are fixed email templates, not submission forms or verified leads. */}
      <section className="container service-bottom-cta" aria-labelledby="jrv-svc-next-title">
        <h2 id="jrv-svc-next-title">Choose the right conversation.</h2>
        <p>Whether you need a Shopify improvement or are building an ecommerce team, start with the requirement. Both options open a draft in your own email app. You can also prepare a brief on the portfolio.</p>
        <div className="jrv-svc-contact-routes">
          <article>
            <p className="jrv-svc-contact-label">Merchants and stores</p>
            <h3>Have a project to solve?</h3>
            <p>Tell me about the storefront, integration, or conversion problem and what success would look like.</p>
            <a href={enquiry} className="button primary" data-jrv-track="email" data-jrv-intent="project" data-jrv-source="service_page">Open project email draft <ArrowUpRight size={17} aria-hidden="true" /></a>
            <Link href="/#contact" className="jrv-svc-evidence-link">Prepare a project brief <ArrowRight size={16} aria-hidden="true" /></Link>
          </article>
          <article>
            <p className="jrv-svc-contact-label">Hiring teams</p>
            <h3>Hiring Shopify expertise?</h3>
            <p>Share the role, responsibilities, and employment arrangement, or review the experience and résumé first.</p>
            <a href={hiringEnquiry} className="button secondary" data-jrv-track="email" data-jrv-intent="hiring" data-jrv-source="service_page">Discuss a hiring role <ArrowUpRight size={17} aria-hidden="true" /></a>
            <Link href="/experience" className="jrv-svc-evidence-link">Review experience <ArrowRight size={16} aria-hidden="true" /></Link>
          </article>
        </div>
        <p className="jrv-svc-contact-note">No message is sent until you choose to send it. Please leave customer records and confidential credentials out of initial enquiries.</p>
      </section>
      <footer className="container service-footer"><Link href="/">Shopify Commerce Engineering <ArrowRight size={15} /></Link><Link href="/privacy">Privacy and analytics</Link></footer>
    </main>
  );
}
