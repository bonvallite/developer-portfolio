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
// Hallmark follow-up: branch conditions follow their headings; concise technique
// summaries avoid repeating the full architecture and milestone descriptions.
// Routing node captions are intentionally compact; the milestone walkthrough,
// engineering techniques and technical documentation retain the detail.
const localStages = [
  { title: 'Exclude from carrier routing', detail: 'No external consignment for eligible local orders.' },
  { title: 'Defer classification', detail: 'Queue from order creation, independently of gifts and edits.' },
  { title: 'Refresh and classify', detail: 'Revalidate the address; save classification and ETA in Shopify.' },
  { title: 'Staff-controlled fulfilment', detail: 'Record only genuine staff-confirmed dispatch and delivery.' },
];

const carrierStages = [
  { title: 'Preserve existing shipping path', detail: 'Keep the existing carrier integration for eligible orders.' },
  { title: 'Carrier system consignment', detail: 'Submit eligible fulfilment to the logistics provider.' },
  { title: 'Receive carrier events', detail: 'Map tracking and delivery events to Shopify.' },
  { title: 'Shopify status and estimates', detail: 'Update order status and delivery estimates.' },
];

const milestones = [
  { title: 'Real operational milestone', detail: 'Staff fulfil the physical items at actual dispatch. At confirmed delivery, they request the next milestone.' },
  { title: 'Explicit Shopify Flow request', detail: 'The active workflow requires both local classification and deliberate staff intent. Its authenticated request identifies the order.' },
  { title: 'Validate before acceptance', detail: 'The Worker checks the current address, method, classification, fulfilment and event history before accepting a queue job.' },
  { title: 'Serial queue processing', detail: 'Revalidate fresh state, guard against conflicting or duplicate events, and record an authorised Shopify fulfilment event and status metadata.' },
  { title: 'Confirm, then continue', detail: 'Check the recorded event and timestamp and clear the staff request after successful writes. Customer notification receipt is a separate acceptance check.' },
];

const techniques = [
  { title: 'Separation of concerns', detail: 'Retain standard shipping; classify physical delivery separately.', icon: GitBranch },
  { title: 'Event-driven orchestration', detail: 'Queue work independently and revalidate current order data before processing.', icon: Clock3 },
  { title: 'Structured data contract', detail: 'Store service, provider, ETA and milestone state in metafields.', icon: Database },
  { title: 'Trust boundaries', detail: 'Verify webhook signatures, API scopes and explicit staff intent.', icon: ShieldCheck },
  { title: 'Defensive state transitions', detail: 'Reject conflicts and reduce duplicate writes. At-least-once delivery is not exactly-once.', icon: Workflow },
  { title: 'Recoverable operations', detail: 'Bound retries, isolate exhausted jobs and reconcile terminal failures.', icon: Cloud },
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
          <p>Conceptual paths sharing one standard shipping order.</p>
        </figcaption>
        <LocalDeliveryMotion mode="routing">
        <div className="cc-local-node" data-local-stage="checkout">
          <Database size={24} data-local-marker aria-hidden="true" />
          <div><span className="cc-local-label">Shopify order</span><strong>Standard shipping at checkout</strong><p>Normal editing rules and independent promotional workflows.</p></div>
        </div>
        <ArrowDown className="cc-local-arrow" size={22} aria-hidden="true" />
        <div className="cc-local-node cc-local-decision" data-local-stage="route-gate">
          <Cloud size={26} data-local-marker aria-hidden="true" />
          <div><span className="cc-local-label">Cloudflare Worker routing gate</span><strong>Check the current delivery address</strong><p>Validate local eligibility before carrier submission.</p></div>
        </div>
        <p className="cc-local-branch-choice" data-local-stage="route-review">Choose one path based on the current destination. Unverifiable addresses require review.</p>
        <div className="cc-local-branches">
          <section className="cc-local-lane cc-local-lane-primary">
            <div className="cc-local-lane-head"><Truck size={22} aria-hidden="true" /><div><h4 id="local-path-title">Local delivery</h4><p className="cc-local-lane-caption">Approved destination</p></div></div>
            <StageList stages={localStages} prefix="local"/>
          </section>
          <section className="cc-local-lane">
            <div className="cc-local-lane-head"><GitBranch size={22} aria-hidden="true" /><div><h4 id="carrier-path-title">Carrier shipping</h4><p className="cc-local-lane-caption">Other eligible destinations</p></div></div>
            <StageList stages={carrierStages} prefix="carrier"/>
          </section>
        </div>
        <div className="cc-local-note">
          <ShieldCheck size={22} aria-hidden="true" />
          <div><strong>Address changes are not a new delivery method.</strong><p>Signed order-update webhooks request fresh classification. Review moves outside scope, conflicts and post-dispatch changes.</p></div>
        </div>
        <ArrowDown className="cc-local-arrow" size={22} aria-hidden="true" />
        <div className="cc-local-node" data-local-stage="shared-order">
          <Database size={24} data-local-marker aria-hidden="true" />
          <div><span className="cc-local-label">Shared order visibility</span><strong>Shopify order data and customer updates</strong><p>Prepared Liquid content reads stored service, ETA and status. Email triggering and receipt remain unverified.</p></div>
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
