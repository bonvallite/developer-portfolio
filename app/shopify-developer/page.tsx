import type { Metadata } from 'next';
import ServicePage, { type ServiceContent } from '../components/ServicePage';

// Search intent and canonical URL are unique to this service route.
// Do not add personal identity schema or claim externally published App Store apps.
// 21 Nov crawl: the concise service description is mirrored in Open Graph
// so search and sharing snippets agree; the canonical and keywords stay put.
export const metadata: Metadata = {
  title: "Shopify Developer | Custom Themes, Liquid & B2B",
  description: "Custom Shopify development for reusable Liquid sections, editable templates, product pages, B2B commerce and ongoing theme maintenance.",
  alternates: { canonical: '/shopify-developer' },
  openGraph: { title: "Shopify Developer | Custom Themes, Liquid & B2B", description: "Custom Shopify development for reusable Liquid sections, editable templates, product pages, B2B commerce and ongoing theme maintenance.", url: 'https://www.jrvallite.com/shopify-developer' },
};

const content: ServiceContent = {
  // Keep this path aligned with this route's canonical metadata.
  path: '/shopify-developer',
  "label": "SHOPIFY DEVELOPER / THEME ENGINEERING",
  "heading": "Custom Shopify development built for your business",
  "lead": "Build, customise and maintain Shopify storefronts with reusable Liquid sections, merchant-editable templates and responsive shopping experiences. Give your marketing team control over routine content changes while keeping complex functionality maintainable.",
  "audience": "For ecommerce teams looking to hire a Shopify developer or commission improvements to an existing Shopify store.",
  // Scope describes offered capabilities, not guaranteed results or Shopify plan entitlements.
  // Project scope is agreed after discovery; these are capabilities, not guaranteed outcomes.
  challenges: [
    { title: "Marketing updates require a developer", description: "Expose supported campaign, media and merchandising controls through reusable sections and blocks so routine updates can be made in the theme editor." },
    { title: "A premium theme cannot meet your requirements", description: "Extend an existing theme while reviewing vendor dependencies, app compatibility and future upgrade risks." },
    { title: "Product pages lack flexibility", description: "Use resource-aware templates, metafields and metaobjects to present relevant product information without duplicating layouts." },
    { title: "Storefront changes introduce regressions", description: "Investigate responsive behaviour, script conflicts and purchase journeys in an unpublished theme before an approved release." }
  ],
  deliverables: [
    { title: "Reusable storefront components", description: "Agreed Liquid sections, nested blocks, JSON templates and scoped CSS or JavaScript with merchant-editable controls." },
    { title: "Design-to-Shopify implementation", description: "Responsive implementation of approved Figma designs or agreed layouts, including mobile and interaction states." },
    { title: "Merchant handover", description: "A guide to supported theme settings, content updates, dependencies and limitations." },
    { title: "Documented release", description: "Affected-file changelog, inline documentation, agreed QA evidence and release or rollback guidance." }
  ],
  questions: [
    { question: "Can you customise my existing premium Shopify theme?", answer: "Yes, subject to reviewing the theme architecture, licence, app dependencies and upgrade constraints. Changes can be developed in an unpublished theme." },
    { question: "Can my marketing team update sections without coding?", answer: "Supported content and layout controls can be exposed through section and block schemas. JSON templates retain selected settings, while new functionality may still require development." },
    { question: "Can you build from Figma?", answer: "Yes. Approved designs can be translated into responsive Liquid components with agreed accessibility, mobile behaviour and theme-editor controls." },
    { question: "Will customisations survive a theme upgrade?", answer: "Compatibility depends on vendor changes and custom code. I document dependencies and assess upgrade risks rather than guarantee automatic compatibility." },
    { question: "Do you publish directly to my live store?", answer: "Development and testing should occur in an unpublished theme or isolated branch. Production publication follows agreed validation and merchant approval." }
  ],
  "areas": [
    {
      "title": "Shopify theme development",
      "description": "Custom sections, blocks, templates, product detail pages, and mobile-first layouts built around maintainable Liquid, HTML, CSS, and JavaScript."
    },
    {title:"Merchant-editable sections and blocks",description:"Expose content, media, layout and campaign settings through section schemas and nested blocks. JSON templates retain independent settings so teams can update supported content without editing Liquid."},
    {title:"Custom product and collection experiences",description:"Build reusable product details, merchandising grids, landing pages and dynamic content using metafields, metaobjects and resource-aware templates."},
    {title:"Premium theme customisation and upgrades",description:"Extend an existing theme while reviewing vendor dependencies, app compatibility and upgrade risks. Preserve supported theme-editor controls where practical."},
    {
      "title": "Product data and B2B",
      "description": "Metafields, product attributes, wholesale purchasing concepts, and Shopify B2B catalogue experiences."
    },
    {
      "title": "Storefront troubleshooting",
      "description": "Investigating broken interfaces, script conflicts, delivery components, accessibility problems, and performance regressions."
    },
    {
      "title": "Integration-aware development",
      "description": "Storefront experiences that work with the wider ecommerce stack, including fulfilment systems, subscriptions, and checkout constraints."
    }
  ],
  "process": [
    {
      "title": "Assess",
      "description": "Review store requirements, affected templates, dependencies, and measurable customer pain points."
    },
    {
      "title": "Implement",
      "description": "Build reusable components in a development theme or branch, expose agreed merchant settings, and document dependencies and compatibility constraints."
    },
    {
      "title": "Verify",
      "description": "Test critical pages, responsive states, theme-editor controls and relevant journeys before an approved release; document limitations and follow-up work."
    },
    {title:"Handover and maintain",description:"Provide a settings guide, affected-file changelog, inline documentation and release or rollback instructions appropriate to the project. Agree ongoing support separately."}
  ],
  // Link to the published source-backed showcase alongside existing evidence.
  "evidence": [
    {title:"Custom Shopify theme engineering",description:"Explore reusable Liquid sections, nested blocks, merchant-managed JSON templates and the actual reference source.",href:"/theme-engineering"},
    {
      "title": "Custom homepage architecture",
      "description": "A modular Shopify homepage case study with responsive sections and theme-editor considerations.",
      "href": "/editorial-homepage-demo"
    },
    {
      "title": "B2B pricing simulator",
      "description": "An independent fictional wholesale calculator demonstrating weight-based purchasing logic.",
      "href": "/b2b-demo"
    },
    {
      "title": "Shopify experience",
      "description": "A broader overview of storefront development, product data, and ecommerce engineering work.",
      "href": "/experience"
    }
  ]
};

export default function Page() {
  return <ServicePage content={content} />;
}
