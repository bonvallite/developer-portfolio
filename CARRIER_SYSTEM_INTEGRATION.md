# Shopify and a carrier system: custom delivery synchronisation app

**Project type:** Commerce and logistics API integration  
**Stack:** Shopify REST Admin API, carrier system, Cloudflare Workers, webhooks, JavaScript, OAuth, order metafields
**Publication:** Public-safe engineering case study; not the employer-owned source code.

## Business problem

Order and fulfilment information lived in Shopify, while shipment movement and delivery milestones lived in the carrier system. Keeping tracking details, fulfilment events and estimated delivery dates aligned required bridging two different platforms. The aim was to reduce fragmented order visibility and support consistent customer-facing delivery updates.

## My contribution: I built both the app and the integration

I designed and developed two connected parts of the solution:

### 1. The custom delivery app I built

I implemented the serverless application layer using a Cloudflare Worker. It coordinates Shopify Admin API calls and fulfilment-order lookups, authentication, event processing, tracking-state handling, delivery-date updates, error investigation and order metafield writes. The application owns the orchestration responsibilities, rather than being simply a configuration change inside an existing Shopify theme.

### 2. The Shopify-to-carrier integration I built

I also developed the integration workflows linking Shopify fulfilment information to carrier consignments and returning shipment tracking, delivery events and estimated delivery-date information to Shopify. This involves mapping the data and behaviours of two different platforms into a consistent order workflow.

**Scope clarification:** These are two parts of one custom technical solution, not a claim of two separately published commercial products or an independently authored carrier system platform. The app is not claimed to be a Shopify App Store listing or embedded administration interface.

## Conceptual architecture

```text
          Shopify orders and fulfilment information
                           ↕
                CUSTOM APP I BUILT
           Cloudflare Worker application
      Authentication · Orchestration · ETA handling
                           ↕
             INTEGRATION I BUILT
             Shopify-to-carrier APIs
      Webhooks · Consignments · Tracking events
                           ↕
                     CARRIER SYSTEM
            Consignments and delivery milestones

  RETURN PATH (through the same app and integration)
  -> Shopify tracking and fulfilment events
  -> Shopify order metafields and estimated delivery dates
```

Arrows describe logical exchange rather than production network boundaries. The integration is implemented and coordinated by the custom app. Exact triggers, webhook secrets, request payloads, retry implementation, operational thresholds and private schema keys are not published.

## Development challenges

- **Authorisation:** Shopify OAuth and fulfilment-related API permissions needed troubleshooting during historical testing.
- **Data mapping:** Warehouse delivery events and Shopify fulfilment events use different state vocabularies and relationships.
- **Repeat events:** Safe idempotency and retry design is important to avoid duplicate consignments and conflicting status changes. This case study does not independently certify production durability.
- **Delivery dates:** Estimates belong to order context and need to reflect changes in delivery movement without presenting forecasts as guarantees.
- **Observability:** Distinguish accepted REST reads, completed Shopify writes and successful end-to-end propagation.

## Evidence boundaries

- **August 2026:** Previous integration testing exercised sample fulfilment and tracking operations. A manual retry successfully wrote an estimated delivery date to one Shopify order. Additional authorisation and deployment issues were investigated.
- **21 October 2026:** A user-provided Shopify app log screenshot shows four successful `GET` requests to versioned REST fulfilment-order resources, plus a seven-day activity graph. The visible requests do not prove successful writes or identify the originating runtime.
- **Not established:** An independently verified zero-error rate, complete synchronisation for every order, a measured business uplift or ongoing production health.

The screenshot itself is excluded because it shows production order identifiers and the private store domain. The portfolio uses explanatory text instead of raw logs or customer records.

## Production quality and handover checklist

1. Confirm current Shopify app scopes and access to all intended fulfilment orders.
2. Trace webhook receipt through consignment correlation and Shopify write confirmation.
3. Verify deduplication, safe retries, non-regressing status transitions and actionable error logs.
4. Compare Shopify order metafields, tracking information and carrier system shipment events across a representative order sample.
5. Check timezone, date formatting and customer-facing ETA wording.
6. Document the currently deployed Worker version, integration ownership and rollback procedure in the private operational runbook.

## Public portfolio enquiry and hiring routes

The results section offers a direct fixed `mailto:` link for Shopify app and API integration enquiries, an internal `/experience` hiring link, retained documentation, and other portfolio projects. No visitor form, CRM, API submission, tracking event, customer record or private Worker code is added. Email delivery remains the visitor's mail-client responsibility, not an action performed by the portfolio.

The route-scoped visual presentation retains JRV obsidian, electric teal and ember orange. Evidence labels are teal; the unresolved verification item is orange. On tablet and phone widths the panel becomes one column. The primary action remains at least 48px high with a visible focus ring. The GitHub browser suite checks link destinations, touch-target height, responsive columns, and the existing simulator and privacy opt-out. A final Vercel preview and manual screen-reader/touch review are still required before release.

## Public showcase

See [the carrier system case study](./app/carrier-system-integration/page.tsx) in the Next.js portfolio, subject to deployment validation. All diagrams and terminology are independently reconstructed from the project description; no private implementation or live customer data is supplied.

## December 2026: preserving order flexibility with local delivery orchestration

Native Shopify Local Delivery restricts order editing, conflicting with post-checkout gift additions and staff amendments. Standard shipping avoids that specific restriction but requires an independent routing and delivery lifecycle. Cart-stage gift selection was considered as a distinct alternative; it would not restore general order editing. See [Shopify order-editing considerations](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations) and [Add order line item](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-line-item).

The conceptual architecture in `LocalDeliveryArchitecture.tsx` shows standard shipping checkout, fresh-address routing, independent deferred classification, local and carrier branches, shared Shopify order data, explicit staff milestone requests, revalidation, serial processing and recovery. These are explanatory diagrams, not a trace. The implementation uses semantic ordered lists, headings and figures, decorative SVG icons and responsive CSS Grid with existing JRV tokens. The underlying diagram needs no JavaScript, media, credentials or network calls. Optional, scoped GSAP walkthroughs enhance selected stages after hydration.

Engineering techniques: separation of concerns; signed webhooks and event-driven queues; structured metafield contract; authenticated staff intent; defensive lifecycle transitions; bounded retries and dead-letter review. At-least-once processing does not guarantee exactly-once effects. Read-only order data corroborated local classification while shipping was retained; exact timing, live editability, carrier exclusion, milestone writes and email receipt remain acceptance checks. Private thresholds, endpoints, schemas, exports and customer records remain outside the public portfolio.

The candidate's final presentation uses an in-page link, explicit alternative delivery paths, sentence-case labels, ordered milestone states and restrained editorial technique rows. Static content remains available if client JavaScript or animation is unavailable. The public diagrams distinguish accepted queue jobs from successful event writes and confirmed email receipt. The pinned Hallmark diagnostic now also targets this route. Browser checks cover both routing lanes and milestone order at desktop, tablet and mobile widths; execution and manual review are release gates, not claimed results.

The optional walkthroughs use the existing GSAP and React hook, with native scenario selection, explicit playback and manual step controls. The routing paths never claim both alternatives for a single order; an unverifiable address stops at review. The staff paths distinguish dispatch from confirmed delivery and stop at invalid or exhausted-retry recovery. React owns the illustrative step, while GSAP provides local transform feedback only. Reduced-motion preferences stop playback and preserve manual inspection. No live event or customer notification is sent. See [GSAP integration](docs/GSAP_INTEGRATION.md) for implementation and verification limits.

Rendered review of the animated candidate found weak select borders, narrow-screen control wrapping and duplicated explanatory text. The chapter now uses stronger token-based native control boundaries, compact labels, branch captions below headings, shorter technique summaries and a capped evidence measure. The full architecture and seven scenario sequences remain intact. The real-browser keyboard test establishes Tab modality before asserting visible focus; 320px control fit, contrast and reduced-motion cleanup are also checked. No new claim of live delivery or notification success.

For faster scanning, the routing figure now uses concise node captions while the staff milestone figure, walkthroughs, techniques and technical explanation retain the detailed responsibilities and evidence boundaries. The preceding revision `b8f1369` passed the complete portfolio browser and source validation; the final caption revision requires its own exact-head checks.
