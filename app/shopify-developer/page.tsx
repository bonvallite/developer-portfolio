import type { Metadata } from 'next';
import ServicePage, { type ServiceContent } from '../components/ServicePage';

// Use the same route-specific summary for search and social sharing.
const description = 'Shopify developer for Liquid themes, B2B and troubleshooting. See examples involving Shopify Flow gifts, local delivery, subscription shipping and GA4.';

export const metadata: Metadata = {
  title: "Shopify Developer | Custom Themes, Liquid & B2B",
  description,
  alternates: { canonical: '/shopify-developer' },
  openGraph: { title: "Shopify Developer | Custom Themes, Liquid & B2B", description, url: 'https://www.jrvallite.com/shopify-developer' },
};

const content: ServiceContent = {
  // Keep this path aligned with this route's canonical metadata.
  path: '/shopify-developer',
  "label": "SHOPIFY DEVELOPER / THEME ENGINEERING",
  "heading": "Custom Shopify development built for your business",
  "lead": "Build, customise and maintain Shopify storefronts with reusable Liquid sections, merchant-editable templates and responsive shopping experiences. Give your marketing team control over routine content changes while keeping complex functionality maintainable.",
  "audience": "For ecommerce teams looking to hire a Shopify developer or commission improvements to an existing Shopify store.",
  // Keep these examples grounded in observed symptoms and the checks used to investigate them.
  // The evidence section links to the full local delivery story and related demonstrations.
  challengesHeading: "Shopify problems I’ve investigated",
  challenges: [
    {
      title: "Shopify Flow stopped adding free gifts to local delivery orders",
      description: "A spend-threshold promotion used Shopify Flow to add free gift line items after checkout. Once we introduced Shopify’s native local delivery, eligible local orders stopped receiving the gift line. I traced the issue to Shopify’s order-editing restriction for that delivery method. Adding the gift to the cart before checkout is the alternative I identified for testing.",
    },
    {
      title: "Mobile menu broke after a Shopify theme upgrade",
      description: "The updated Liquid header was still loading CSS and JavaScript bundles from the previous theme version. I traced the menu failure to that mismatch. I now check the header markup and its assets together during upgrade reviews.",
    },
    {
      title: "Shopify pages included the same stylesheet twice",
      description: "I found the same CSS URL referenced twice in the rendered HTML across three templates. I used the repeated URL to narrow the investigation to shared theme and app includes, where duplicate references can affect stylesheet order.",
    },
    {
      title: "Shipping charges looked wrong on subscription orders",
      description: "I compared Shopify shipping rates, discounts and final charges alongside Recharge subscription rules and Zapiet delivery zones. One apparent exception showed the original shipping rate with a full discount applied. The amount charged was the field that resolved it.",
    },
    {
      title: "Shopify orders and GA4 purchases did not match",
      description: "I found fewer purchases in Google Analytics 4 than orders in Shopify for the same reporting period. I compared the two sources using aligned dates and order exclusions, then treated consent and purchase event delivery as possible causes to investigate.",
    },
  ],
  // Project scope is agreed after discovery and depends on merchant requirements.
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
    {
      title: "Shopify Flow and local delivery gifts",
      description: "Read how three failed orders exposed an order-editing restriction and what moving gift insertion to the cart would involve.",
      href: "/projects/shopify-local-delivery-gifts",
    },
    {title:"Custom Shopify theme engineering",description:"Explore reusable Liquid sections, nested blocks, merchant-managed JSON templates and the actual reference source.",href:"/theme-engineering"},
    {
      title: "Shopify shipping and subscription checkout",
      description: "See how mixed carts, subscription orders and shipping discounts were reviewed against final checkout charges.",
      href: "/shipping-integration",
    },
    {
      title: "Shopify and GA4 purchase reconciliation",
      description: "Use sample data to compare the two purchase counts and see which reporting definitions to check.",
      href: "/analytics-lab",
    },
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
