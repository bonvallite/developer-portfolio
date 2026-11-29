import type { Metadata } from 'next';
import ServicePage, { type ServiceContent } from '../components/ServicePage';

// Search intent and canonical URL are unique to this service route.
// Do not add personal identity schema or claim externally published App Store apps.
export const metadata: Metadata = {
  title: "Shopify CRO Specialist | Conversion Optimisation",
  description: "Conversion rate optimisation for Shopify stores: GA4 funnel analysis, Shopify Analytics, behaviour insights, UX diagnosis, and tested improvement opportunities.",
  alternates: { canonical: '/shopify-cro' },
  openGraph: { title: "Shopify CRO Specialist | Conversion Optimisation", description: "Conversion rate optimisation for Shopify stores: GA4 funnel analysis, Shopify Analytics, behaviour insights, UX diagnosis, and tested improvement opportunities.", url: 'https://www.jrvallite.com/shopify-cro' },
};

const content: ServiceContent = {
  // Keep this path aligned with this route's canonical metadata.
  path: '/shopify-cro',
  "label": "SHOPIFY CRO / CONVERSION RATE OPTIMISATION",
  "heading": "Shopify CRO Specialist for better customer journeys",
  "lead": "Understand where customers drop out, investigate the underlying experience, and prioritise changes that make Shopify storefronts clearer and easier to use.",
  "audience": "For ecommerce teams looking for conversion-focused analysis and implementable Shopify UX and technical improvements.",
  // CRO findings are hypotheses until validated; measurement gaps and traffic
  // limitations are documented rather than presented as guaranteed uplift.
  challenges: [
    { title: "Visitors browse but rarely add to cart", description: "Examine product discovery, merchandising, product-page clarity, mobile interaction and trust information before selecting changes." },
    { title: "Customers abandon checkout", description: "Review the available checkout funnel, shipping expectations, cart behaviour and payment-stage friction within Shopify plan and checkout constraints." },
    { title: "Analytics platforms report different results", description: "Compare event definitions, consent, attribution windows and implementation quality across Shopify Analytics and GA4 before interpreting conversion rates." },
    { title: "Teams cannot tell which changes helped", description: "Create testable hypotheses, define success and guardrail metrics, and plan appropriate before-and-after or controlled measurement." }
  ],
  deliverables: [
    { title: "Funnel and instrumentation review", description: "A documented assessment of Shopify and GA4 reporting, event coverage, tracking discrepancies and data-quality caveats." },
    { title: "Prioritised UX opportunity register", description: "Specific customer-journey findings with evidence, impact assumptions, implementation effort and recommended next checks." },
    { title: "Storefront improvement specifications", description: "Scoped product, collection, navigation or cart changes with responsive and accessibility acceptance criteria." },
    { title: "Validation and reporting plan", description: "Defined baseline, test or comparison approach, guardrail metrics and an evidence-led results summary that separates correlation from causation." }
  ],
  questions: [
    { question: "Can you guarantee a higher Shopify conversion rate?", answer: "No. Conversion depends on traffic quality, pricing, product demand, operations and other factors. Recommendations are hypotheses until measured." },
    { question: "Do you use both Shopify Analytics and GA4?", answer: "Yes, when access is available. I compare definitions, attribution and tracking quality rather than assume the platforms should report identical totals." },
    { question: "Can you improve checkout on any Shopify plan?", answer: "Checkout customisation depends on Shopify plan entitlements and supported extensibility. I assess what can be changed before proposing a solution." },
    { question: "Do you run A/B tests?", answer: "Testing can be scoped when suitable tools, consent and sufficient traffic are available. Where controlled tests are impractical, results need clearly stated limitations." },
    { question: "Will you review mobile shopping experiences?", answer: "Yes. Mobile navigation, product information, calls to action, performance and cart behaviour are included where relevant, with responsive QA in the implementation scope." }
  ],
  "areas": [
    {
      "title": "Conversion funnel analysis",
      "description": "Assess product views, add-to-cart events, checkout starts, purchase reporting, and data discrepancies between systems."
    },
    {
      "title": "Behaviour and usability",
      "description": "Review session recordings, heatmaps, mobile journeys, navigation, calls to action, and page-level friction where data is available."
    },
    {
      "title": "Storefront improvements",
      "description": "Evaluate product page hierarchy, collection discovery, cart interactions, performance, and customer reassurance."
    },
    {
      "title": "Measurement and validation",
      "description": "Review instrumentation, compare results over suitable periods, and distinguish observed outcomes from hypotheses."
    }
  ],
  "process": [
    {
      "title": "Measure",
      "description": "Review conversion reporting and analytics reliability before drawing conclusions."
    },
    {
      "title": "Diagnose",
      "description": "Identify specific friction points and formulate prioritised hypotheses for improvements."
    },
    {
      "title": "Validate",
      "description": "Implement or specify changes, check events and UX, and assess results without overstating causality."
    }
  ],
  // Add relevant published technical evidence without replacing existing examples.
  "evidence": [
    {"title":"Analytics engineering lab","description":"Explore a fictional funnel dashboard and documented data validation patterns.","href":"/analytics-lab"},
    {
      "title": "Conversion audit case study",
      "description": "A documented Shopify journey analysis with GA4, Shopify Analytics, and behavioural insights.",
      "href": "/conversion-audit"
    },
    {
      "title": "Custom Shopify homepage",
      "description": "A modular, mobile-oriented storefront demonstration focused on product discovery.",
      "href": "/editorial-homepage-demo"
    },
    {
      "title": "Technical experience",
      "description": "Examples of analytics diagnostics and practical commerce engineering responsibilities.",
      "href": "/experience"
    }
  ]
};

export default function Page() {
  return <ServicePage content={content} />;
}
