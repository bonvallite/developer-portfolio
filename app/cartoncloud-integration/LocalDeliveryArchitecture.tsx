import { ArrowDown, ArrowRight, Clock3, Cloud, Database, GitBranch, ShieldCheck, Truck, Workflow } from 'lucide-react';
import LocalDeliveryMotion from './LocalDeliveryMotion';

// 11 Dec 2026: public-safe server-rendered architecture. Source-order lists
// describe the same relationships as the visual arrows. Two small GSAP client
// wrappers add optional fictional walkthroughs; no live credentials, merchant
// configuration or provider calls. The diagrams are
// logical responsibilities, not a timing trace or production topology.
// Sentence-case labels, unboxed editorial technique rows and a static reading
// order preserve hierarchy and reduce decorative density. Role=list restores
// Safari list semantics when CSS removes native markers.
const localStages = [
  { title: 'Exclude from carrier routing', detail: 'An eligible local destination must not create an external consignment.' },
  { title: 'Defer classification', detail: 'A Cloudflare Queue job is anchored to the original order time. Gift processing and staff edits remain independent.' },
  { title: 'Refresh and classify', detail: 'Re-read the order, validate its destination, and write the internal delivery service and estimated window to Shopify.' },
  { title: 'Staff-controlled fulfilment', detail: 'Only a genuine dispatch or delivery can be requested by staff. The checkout method remains standard shipping.' },
];

const carrierStages = [
  { title: 'Preserve existing shipping path', detail: 'Eligible non-local orders continue through the original carrier integration.' },
  { title: 'CartonCloud consignment', detail: 'The fulfilment workflow submits shipping information to the external logistics provider.' },
  { title: 'Receive carrier events', detail: 'The integration maps tracking and delivery updates back into the Shopify order context.' },
  { title: 'Shopify status and estimates', detail: 'Order records and customer-facing content reflect the carrier delivery pathway.' },
];

const milestones = [
  { title: 'Real operational milestone', detail: 'Staff fulfil the physical items at actual dispatch. At confirmed delivery, they request the next milestone.' },
  { title: 'Explicit Shopify Flow request', detail: 'The active workflow requires both local classification and deliberate staff intent. Its authenticated request identifies the order.' },
  { title: 'Validate before acceptance', detail: 'The Worker checks the current address, method, classification, fulfilment and event history before accepting a queue job.' },
  { title: 'Serial queue processing', detail: 'Revalidate fresh state, guard against conflicting or duplicate events, and record an authorised Shopify fulfilment event and status metadata.' },
  { title: 'Confirm, then continue', detail: 'Check the recorded event and timestamp and clear the staff request after successful writes. Customer notification receipt is a separate acceptance check.' },
];

const techniques = [
  { title: 'Separation of concerns', detail: 'Checkout eligibility is not the same as the physical delivery provider. Retain standard shipping without converting the order later.', icon: GitBranch },
  { title: 'Event-driven orchestration', detail: 'Authenticated webhooks and delayed jobs keep post-order processing independent. A job reads current data instead of trusting a stale event snapshot.', icon: Clock3 },
  { title: 'Structured data contract', detail: 'Order metafields carry the delivery provider, service classification, estimated window and milestone state. The prepared Liquid template reads the stored estimate rather than calculating another one.', icon: Database },
  { title: 'Trust boundaries', detail: 'Signed Shopify events, scoped API access and authenticated staff requests separate incoming events from authorised mutations.', icon: ShieldCheck },
  { title: 'Defensive state transitions', detail: 'Check existing fulfilment events and physical readiness, reject conflicting history, and serialise processing to reduce duplicate writes. At-least-once delivery is not exactly-once.', icon: Workflow },
  { title: 'Recoverable operations', detail: 'Retry transient failures within a bound, route exhausted retries to a dead-letter queue, and surface terminal policy failures for manual reconciliation.', icon: Cloud },
];

function StageList({ stages, prefix }: { stages: ReadonlyArray<{ title: string; detail: string }>; prefix: 'local' | 'carrier' | 'milestone' }) {
  return (
    <ol className="cc-local-stages" role="list">
      {stages.map((stage, index) => (
        <li key={stage.title} data-local-stage={prefix + '-' + index}>
          <span className="cc-local-step" data-local-marker aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div><strong>{stage.title}</strong><p>{stage.detail}</p></div>
        </li>
      ))}
    </ol>
  );
}

export default function LocalDeliveryArchitecture() {
  return (
    <div className="cc-local-architecture">
      <figure className="cc-local-figure" aria-labelledby="local-architecture-title">
        <figcaption>
          <h3 id="local-architecture-title">From checkout to the right delivery path</h3>
          <p>Conceptual architecture. Each branch has its own responsibilities; the standard shipping order remains the shared record.</p>
        </figcaption>
        <LocalDeliveryMotion mode="routing">
        <div className="cc-local-node" data-local-stage="checkout">
          <Database size={24} data-local-marker aria-hidden="true" />
          <div><span className="cc-local-label">Shopify order</span><strong>Standard shipping at checkout</strong><p>Normal editing rules still apply. Existing promotional and staff workflows can operate independently.</p></div>
        </div>
        <ArrowDown className="cc-local-arrow" size={22} aria-hidden="true" />
        <div className="cc-local-node cc-local-decision" data-local-stage="route-gate">
          <Cloud size={26} data-local-marker aria-hidden="true" />
          <div><span className="cc-local-label">Cloudflare Worker routing gate</span><strong>Check the current delivery address</strong><p>Before carrier submission, determine whether the order is in the approved local service area. Unverifiable addresses are deferred for review.</p></div>
        </div>
        <p className="cc-local-branch-choice" data-local-stage="route-review">Choose one path based on the current destination. If the address cannot be verified, stop for review.</p>
        <div className="cc-local-branches">
          <section className="cc-local-lane cc-local-lane-primary">
            <div className="cc-local-lane-head"><Truck size={22} aria-hidden="true" /><div><span className="cc-local-label">Approved destination</span><h4 id="local-path-title">Local delivery</h4></div></div>
            <StageList stages={localStages} prefix="local"/>
          </section>
          <section className="cc-local-lane">
            <div className="cc-local-lane-head"><GitBranch size={22} aria-hidden="true" /><div><span className="cc-local-label">Other eligible destinations</span><h4 id="carrier-path-title">Carrier shipping</h4></div></div>
            <StageList stages={carrierStages} prefix="carrier"/>
          </section>
        </div>
        <div className="cc-local-note">
          <ShieldCheck size={22} aria-hidden="true" />
          <div><strong>Address changes are not a new delivery method.</strong><p>Signed order-update webhooks request fresh classification. Moves outside the local scope, conflicting event history, and changes after dispatch require operational review.</p></div>
        </div>
        <ArrowDown className="cc-local-arrow" size={22} aria-hidden="true" />
        <div className="cc-local-node" data-local-stage="shared-order">
          <Database size={24} data-local-marker aria-hidden="true" />
          <div><span className="cc-local-label">Shared order visibility</span><strong>Shopify order data and customer updates</strong><p>Use stored service, ETA and fulfilment status. The prepared Liquid notification content is designed to read these records. Actual email triggering and receipt must be validated.</p></div>
        </div>
        </LocalDeliveryMotion>
      </figure>

      <figure className="cc-local-figure" aria-labelledby="local-milestone-title">
        <figcaption>
          <h3 id="local-milestone-title">Staff action to verified delivery event</h3>
          <p>A repeatable sequence for genuine dispatch and completion, not an automatic promise that a parcel is moving.</p>
        </figcaption>
        <LocalDeliveryMotion mode="milestones">
        <div className="cc-local-milestones">
          <StageList stages={milestones} prefix="milestone"/>
          <aside className="cc-local-recovery" data-local-stage="recovery">
            <ShieldCheck size={24} data-local-marker aria-hidden="true" />
            <h4>Stop, retry or review</h4>
            <p>Acceptance into the queue is not proof of a completed write.</p>
            <dl>
              <dt>Invalid request or state</dt><dd>Reject before making a new milestone.</dd>
              <dt>Transient failure</dt><dd>Bounded retry, then dead-letter review if exhausted.</dd>
              <dt>Conflicting lifecycle</dt><dd>Keep the staff request for reconciliation; do not fabricate an event.</dd>
            </dl>
          </aside>
        </div>
        <ol className="cc-local-state-flow" role="list" aria-label="Delivery milestone order">
          <li>Fulfilled at dispatch<ArrowRight size={18} aria-hidden="true" /></li>
          <li data-local-stage="state-out"><span data-local-marker>Out for delivery</span><ArrowRight size={18} aria-hidden="true" /></li>
          <li data-local-stage="state-delivered"><span data-local-marker>Delivered after confirmation</span></li>
        </ol>
        </LocalDeliveryMotion>
      </figure>

      <section className="cc-local-techniques">
        <h3 id="local-techniques-title">Engineering techniques behind the solution</h3>
        <div className="cc-local-technique-grid">
          {techniques.map(({ title, detail, icon: Icon }) => (
            <div key={title} className="cc-local-technique"><Icon size={23} aria-hidden="true" /><div><h4>{title}</h4><p>{detail}</p></div></div>
          ))}
        </div>
      </section>
      <p className="disclaimer">Independently written diagrams and design explanations. No live request, customer record, private rule values or production payload is used.</p>
    </div>
  );
}
