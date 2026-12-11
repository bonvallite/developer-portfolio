import type { Metadata } from 'next';
import ServicePage, { type ServiceContent } from '../components/ServicePage';

// Search intent and canonical URL are unique to this service route.
// Do not add personal identity schema or claim externally published App Store apps.
export const metadata: Metadata = {
  title: "Ecommerce Manager | Shopify Store Operations",
  description: "Shopify ecommerce management covering product catalogues, promotions, reporting, technical operations, B2B workflows, and customer journey improvements.",
  alternates: { canonical: '/ecommerce-management' },
  openGraph: { title: "Ecommerce Manager | Shopify Store Operations", description: "Shopify ecommerce management covering product catalogues, promotions, reporting, technical operations, B2B workflows, and customer journey improvements.", url: 'https://www.jrvallite.com/ecommerce-management' },
};

const content: ServiceContent = {
  // Keep this path aligned with this route's canonical metadata.
  path: '/ecommerce-management',
  "label": "ECOMMERCE MANAGER / SHOPIFY OPERATIONS",
  "heading": "Ecommerce Management for Shopify operations and growth",
  "lead": "Hands-on ecommerce operations with the technical depth to diagnose storefront problems, maintain product information, review performance, and coordinate improvements.",
  "audience": "For retailers and hiring teams seeking an ecommerce manager who can connect commercial priorities with Shopify execution.",
  // Operational deliverables are scoped with the merchant; reporting findings are
  // evidence-led and do not imply guaranteed revenue or conversion improvements.
  challenges: [
    { title: "Catalogue quality is inconsistent", description: "Audit product information, images, collection structure, metafields and merchandising rules to identify gaps and establish repeatable standards." },
    { title: "Campaign launches depend on manual coordination", description: "Plan promotional content, discount eligibility, landing pages and operational dependencies with clear owners and release checks." },
    { title: "Sales and marketing reports disagree", description: "Reconcile Shopify and analytics definitions, investigate attribution and tracking discrepancies, and report limitations alongside decisions." },
    { title: "Operational rules are difficult to maintain", description: "Review fulfilment, shipping, subscriptions, B2B purchasing and Shopify Flow dependencies before changing customer-facing behaviour." }
  ],
  deliverables: [
    { title: "Catalogue and merchandising audit", description: "Prioritised findings covering product data, collection presentation, content consistency and maintainable update procedures." },
    { title: "Campaign implementation plan", description: "A documented calendar, storefront requirements, discount checks, stakeholder approvals and rollback considerations." },
    { title: "Ecommerce performance reporting", description: "Defined metrics, source comparisons, funnel observations and a prioritised action register with measurement caveats." },
    { title: "Operational runbooks and handover", description: "Workflow documentation, ownership and escalation notes, QA evidence and ongoing maintenance recommendations." }
  ],
  questions: [
    { question: "Can you manage both Shopify content and technical improvements?", answer: "Yes. The engagement can combine catalogue and campaign operations with scoped theme, workflow or integration work, subject to access and priorities." },
    { question: "Do you manage promotions and seasonal launches?", answer: "I can plan and implement agreed campaign pages, merchandising and discount rules, with checks for eligibility, dates, delivery constraints and approval." },
    { question: "Can you fix differences between Shopify and GA4 reports?", answer: "I can investigate tracking setup, event definitions, attribution and reporting windows. Some differences are inherent to the platforms and may not be fully removable." },
    { question: "Can you support Shopify B2B and subscriptions?", answer: "I can review catalogue access, pricing, order rules and subscription interactions within the capabilities of the store plan and installed apps." },
    { question: "Will ecommerce management guarantee sales growth?", answer: "No. Improvements are prioritised using available evidence, but results depend on traffic, offer, pricing, operations and external conditions." }
  ],
  "areas": [
    {
      "title": "Catalogue and merchandising",
      "description": "Product information, collections, metafields, promotional landing pages, and consistent customer-facing content."
    },
    {
      "title": "Promotions and operations",
      "description": "Discount logic, fulfilment constraints, shipping considerations, B2B purchasing flows, and workflow coordination."
    },
    {
      "title": "Reporting and prioritisation",
      "description": "Shopify Analytics, GA4, Klaviyo reporting, funnel analysis, and practical analysis of sales and conversion issues."
    },
    {
      "title": "Technical ownership",
      "description": "Coordinating fixes, maintaining Shopify themes, documenting changes, and communicating requirements to stakeholders."
    }
  ],
  "process": [
    {
      "title": "Review the operation",
      "description": "Examine catalogue quality, campaigns, technical blockers, reporting and purchase journeys."
    },
    {
      "title": "Prioritise",
      "description": "Rank work by customer impact, operational risk, evidence, and implementation effort."
    },
    {
      "title": "Deliver and report",
      "description": "Coordinate execution, verify changes, and report the results with clear caveats."
    }
  ],
  // Add relevant published technical evidence without replacing existing examples.
  // The commercial story describes a qualified store-wide outcome, not
  // campaign-attributed revenue or private merchant figures.
  "evidence": [
    { title: "Focused Black Friday campaign", description: "A single-range promotion, Shopify execution and a record monthly store-wide outcome.", href: "/#black-friday-case-study" },
    { title: "Black Friday campaign engineering", description: "Explore the curated templates, subscriber paths, Markets and catalogue rollout, and commercial results in the full case study.", href: "/projects/black-friday-case-study" },
    {"title":"Merchant-managed theme architecture","description":"Explore how editable campaign settings and reusable templates support routine merchandising updates.","href":"/theme-engineering"},
    {
      "title": "Professional experience",
      "description": "Examples of ecommerce operations, technical project ownership, and Shopify maintenance.",
      "href": "/experience"
    },
    {
      "title": "Shopify Flow automation",
      "description": "Generalised examples for operations reporting, loyalty, and promotional processing.",
      "href": "/shopify-flow"
    },
    {
      "title": "Shipping integrations",
      "description": "A case study on resolving conflicts between delivery zones, subscriptions, and checkout rules.",
      "href": "/shipping-integration"
    }
  ]
};

export default function Page() {
  return <ServicePage content={content} />;
}
