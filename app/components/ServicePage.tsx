import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import './cinematic-service.css';
import BookCall from './BookCall';
import ProjectEnquiryForm from './ProjectEnquiryForm';
import { getProjectContact, type EnquirySource } from '../../lib/project-contact';

// 20 November: this shared route now uses the cinematic JRV service design.
// All four indexed service pages keep their SEO canonical and data model.
// Service pages use the same project form and booking destination as the homepage.
// Cross-link the other three service routes; omit the current route. WebPage and Service JSON-LD repeat visible route content and canonical paths;
// no invented provider identity, ratings, prices or commercial outcomes.
export type ServiceContent = {
  path: string;
  label: string;
  heading: string;
  lead: string;
  audience: string;
  // Optional editorial sections are server-rendered; omitted routes keep their existing layout.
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
  const { booking, delivery, preview } = getProjectContact();
  const source = content.path.slice(1) as EnquirySource;
  return (
    <main className="service-page jrv-svc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webPageSchema }} />
      <header className="container service-header"><span className="jrv-svc-wordmark">{'{JRV}'}</span>
        <Link href="/" className="service-back"><ArrowLeft size={17} /> Back to portfolio</Link>
        <a href="#contact" className="button secondary">Discuss a project <ArrowUpRight size={16} /></a>
      </header>
      <section className="container service-hero"><div className="jrv-svc-hero-grid" aria-hidden="true"/><div className="jrv-svc-hero-copy">
        <p className="jrv-svc-category">{content.label}</p>
        <h1>{content.heading}</h1>
        <p className="service-lead">{content.lead}</p>
        <p className="service-audience">{content.audience}</p>
        <div className="actions">
          <a href="#contact" className="button primary">Discuss a Shopify project <ArrowUpRight size={17} /></a>
          <BookCall href={booking} className="button secondary" />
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
        <h2 id="service-challenges">Problems I solve</h2>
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
      <section className="container service-bottom-cta" id="contact" aria-labelledby="jrv-svc-next-title">
        <h2 id="jrv-svc-next-title">Discuss your Shopify project</h2>
        <p>Tell me what you need help with and what success would look like.</p>
        <ProjectEnquiryForm source={source} enabled={!!delivery} preview={preview} />
      </section>
      <footer className="container service-footer"><Link href="/">Shopify Commerce Engineering <ArrowRight size={15} /></Link><Link href="/privacy">Privacy and analytics</Link></footer>
    </main>
  );
}
