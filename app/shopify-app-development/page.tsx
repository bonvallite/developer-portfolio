import type { Metadata } from 'next';
import ServicePage, { type ServiceContent } from '../components/ServicePage';

// Search intent and canonical URL are unique to this service route.
// Do not add personal identity schema or claim externally published App Store apps.
export const metadata: Metadata = {
  title: "Custom Shopify Apps & API Integration Developer",
  description: "Custom Shopify app and API integration engineering with GraphQL, REST, OAuth, webhooks, Cloudflare Workers, fulfilment automation and serverless workflows.",
  alternates: { canonical: '/shopify-app-development' },
  openGraph: { title: "Custom Shopify Apps & API Integration Developer", description: "Custom Shopify app and API integration engineering with GraphQL, REST, OAuth, webhooks, Cloudflare Workers, fulfilment automation and serverless workflows.", url: 'https://www.jrvallite.com/shopify-app-development' },
};

const content: ServiceContent = {
  // Keep this path aligned with this route's canonical metadata.
  path: '/shopify-app-development',
  "label": "SHOPIFY APPS / API INTEGRATIONS",
  "heading": "Custom Shopify Apps and API Integrations",
  "lead": "Connect Shopify to external systems using custom application logic, authenticated APIs, webhooks, and serverless infrastructure designed around reliable ecommerce operations.",
  "audience": "For Shopify merchants and engineering teams needing a custom integration or automation, rather than an off-the-shelf app.",
  // Integration scope and platform access are assessed per project. Examples describe
  // engineering patterns, not a published App Store listing or guaranteed uptime.
  challenges: [
    { title: "Orders require manual re-entry", description: "Map order events and data contracts between Shopify and fulfilment or operational systems, reducing repetitive handling where an integration is suitable." },
    { title: "Tracking and delivery dates are inconsistent", description: "Define an authoritative source for estimates, tracking events and customer-facing status, with explicit fallbacks for missing or delayed data." },
    { title: "Webhook retries create duplicate actions", description: "Design verified webhook processing, idempotency keys, deduplication and retry-safe state transitions." },
    { title: "Integration failures are hard to diagnose", description: "Document event flows, error classification, structured logging, operational alerts and safe manual recovery procedures." }
  ],
  deliverables: [
    { title: "Integration architecture and data contract", description: "A scoped event-flow diagram, field mappings, permissions, failure scenarios and ownership of each system." },
    { title: "Custom application or serverless endpoints", description: "Agreed authenticated Shopify API operations, webhook handlers and third-party integration logic." },
    { title: "Resilience and security controls", description: "Appropriate signature verification, least-privilege access, duplicate-event handling, bounded retries and credential management." },
    { title: "Operational handover and release evidence", description: "Documented configuration, monitoring and recovery guidance, test cases and an approved deployment or rollback plan." }
  ],
  questions: [
    { question: "Do I need a public Shopify App Store app?", answer: "Not necessarily. A custom app or private integration may fit a single merchant's requirements, subject to Shopify's current platform rules, permissions and the store's needs." },
    { question: "Can Shopify connect to my warehouse or delivery provider?", answer: "Often, if the other system provides suitable APIs, webhooks or supported integration methods. Feasibility depends on data access, event timing and operational rules." },
    { question: "What happens if the same webhook arrives twice?", answer: "Webhook consumers should be designed for repeated delivery, using verification, idempotency and state checks where appropriate. Exact safeguards depend on the operation." },
    { question: "Can you guarantee real-time synchronisation?", answer: "No. Delivery and processing depend on Shopify, third-party systems and network availability. The design should define acceptable delays, retries, reconciliation and failure visibility." },
    { question: "How are credentials and customer data handled?", answer: "Use scoped permissions, protected secrets and minimal data retention. Security, privacy, test data and access requirements are agreed before implementation." }
  ],
  "areas": [
    {
      "title": "Shopify APIs and authentication",
      "description": "REST and GraphQL workflows, OAuth concepts, authenticated requests, and responsible credential handling."
    },
    {
      "title": "Webhooks and event processing",
      "description": "Webhook verification, event deduplication, retries, state transitions, and fulfilment status synchronisation patterns."
    },
    {
      "title": "Serverless custom applications",
      "description": "Cloudflare Worker-based application logic and API endpoints to connect Shopify with third-party systems."
    },
    {
      "title": "Operational integration",
      "description": "Shipping estimates, warehouse tracking, customer notifications, and maintainable cross-system data flows."
    }
  ],
  "process": [
    {
      "title": "Define the contract",
      "description": "Identify the systems, events, permissions, data mappings, and failure conditions."
    },
    {
      "title": "Build and document",
      "description": "Implement the relevant API flows and business rules with change tracking and security safeguards."
    },
    {
      "title": "Test edge cases",
      "description": "Check authentication, duplicate events, retries, unexpected responses, and deployment behaviour."
    }
  ],
  // Add relevant published technical evidence without replacing existing examples.
  "evidence": [
    {"title":"Commerce integration engineering lab","description":"Explore original demonstrations of event-driven architecture and operational integration patterns.","href":"/projects/commerce-integration-engineering"},
    {
      "title": "Shopify-to-carrier integration",
      "description": "Case study documenting a custom delivery application, serverless Worker, and fulfilment tracking integration.",
      "href": "/carrier-system-integration"
    },
    {
      "title": "Delivery calculator demonstration",
      "description": "An independently authored postcode and dispatch-date rules demonstration.",
      "href": "/chilled-delivery-demo"
    },
    {
      "title": "Shopify Flow automation",
      "description": "Examples of rule-based operations automation and workflow design.",
      "href": "/shopify-flow"
    }
  ]
};

export default function Page() {
  return <ServicePage content={content} />;
}
