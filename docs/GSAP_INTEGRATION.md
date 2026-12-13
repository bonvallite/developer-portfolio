# GSAP integration — JRV portfolio

**Updated:** 11 December 2026  
**Status:** Published to JRV production: Hallmark Phase 6 motion refinements through PR #125 (merge `f33ac37`, production `dpl_3gLqUdXVvn58V5e74ujWBYJUWurz` READY). Initial GSAP publication through PR #106 on 26 November 2026 (`7ec6d0c`) remains in history.  
**Design system:** v1.16 published; v1.15 and earlier releases remain in history. Local Delivery motion is a draft PR #127 candidate, not published.

## 13 December 2026 — Remove decorative Replay buttons

Hero, campaign and shared story cues play on viewport entry. Demos still animate when a visitor changes the relevant selection or confirms a reward. The calendar retains pause and resume. Theme traces and incident recovery retain controls that inspect or change the simulation state. Runtime reduced-motion changes revert scoped GSAP motion and keep the full evidence readable. [GSAP React integration](https://github.com/greensock/react) · [Modern Web Guidance on motion](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md)

## Official source and dependency versions

- Source: https://github.com/greensock/GSAP
- React integration: https://github.com/greensock/react
- Guides: https://gsap.com/docs/v3/ and https://gsap.com/resources/React/
- Exact direct dependency versions: `gsap@3.15.1`, `@gsap/react@2.1.2`.
- Licence: GreenSock Standard No Charge Licence, not MIT. Commercial website use is generally permitted under its terms; review the licence before building a competing visual animation product or redistributing it. Do not use GSAP 4 beta for this release.

## Scope of the first working example

`app/components/GsapHeroMotion.tsx` wraps the homepage hero copy. The 12 December preview moves the experience label and each of the two headline phrases up 8px over 500 ms, with 100 ms between starts. The existing 6px, 320 ms lead movement overlaps the sequence. The H1 container, skip destination and actions stay in place. The full-opacity copy and CTAs are server-rendered and readable before hydration.

An IntersectionObserver starts playback once on viewport entry. The native **Replay hero introduction** button restarts the same paused timeline. GSAP clears the transforms when playback finishes. MatchMedia cleanup cancels playback, resets transforms and hides replay when reduced motion is enabled. If a visitor enables full motion again after playback has started, the replay button returns with no automatic restart.

The component is client-only, uses the official `useGSAP()` hook to bind its work to a single React ref, registers the hook, and uses `gsap.matchMedia()` to respect `prefers-reduced-motion: no-preference`. GSAP context/media reverts transforms and listeners on unmount or a change to the motion preference. The homepage does **not** use `ScrollTrigger`, `ScrollSmoother`, additional global scroll listeners, external fonts, or marketing trackers. The separate shipping case study uses `ScrollTrigger` locally as explained below.

## 12 December 2026 homepage order and pricing preview

The systems story uses the shared scoped `StoryMotion` timeline. It traces the existing cue order from Shopify to the Worker and CartonCloud, follows the tracking callback and Shopify write-back, and ends at a native notification that may be requested. The same marker measures its waypoints in the responsive layout on playback. It uses GSAP core transforms and finishes in under three seconds. Viewport entry starts playback once and the existing replay button restarts it.

`WorkbenchPricingMotion` loads Flip from the existing GSAP dependency when Wholesale opens with full motion enabled. It measures the alternate CSS layout and restores the selected layout synchronously before animating the indicator and summary cells for 450 ms. React keeps the selected pricing context, displayed amounts and control states authoritative. Replay changes only presentation, and reduced-motion cleanup finishes pending transforms and hides the replay control. The pricing demo starts in B2B with its existing fictional thresholds. Retail uses the same basket at the undiscounted subtotal. Both demos run locally in the browser. [GSAP Flip](https://gsap.com/docs/v3/Plugins/Flip/) and [Modern Web Guidance on motion](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md).

## Four existing diagrams that benefit from animation

The published v1.15 release extends the foundation with **four existing diagrams**, selected because motion reveals *causality* rather than adding decoration. All existing project headings, text, source/evidence boundaries, state controls and fictional demo rules remain visible and operable without JavaScript animation.

| Route | What animates | Why it improves understanding |
| --- | --- | --- |
| `/shipping-integration` | Three responsibility cards -> rate-decision arrows -> customer-facing outcome, once on scroll, plus a **Replay the rate decision** button | Explains how subscription, delivery-zone and Shopify checkout rules contribute to one final charge; it is not a live rate calculation |
| `/projects/commerce-integration-engineering` | Selected network node, event rail and inspector whenever a step changes, plus optional **Play flow / Pause flow** | Follows one of three fictional order/fulfilment/tracking paths and identifies which boundary is active |
| `/carrier-system-integration` | Selected trace step and inspector, plus optional **Play trace / Pause trace** | A rejected signature or failed Shopify write explicitly stops progression; never plays through an invented success |
| `/projects/spend-and-save` | The manually selected configuration/storefront/Flow/confirmation layer and its explanatory code | Shows which subsystem owns the responsibility; does not change subtotal, rewards, committed edits or notifications |

### Source ownership and cleanup

`app/components/useDiagramStageMotion.ts` owns only the lightweight selected-stage pulse and detail transform. It receives a *stage key*, never permission to alter business state. The host React components keep `aria-pressed`, selected stage, disabled steps, fictional outcomes and recovery rules authoritative. The helper scopes its selectors to a local `ref`, uses `useGSAP()` with `revertOnUpdate`, and reverts on preference changes. It does not hide text or block focus.

`app/shipping-integration/ShippingFlowMotion.tsx` is a separate page-local client wrapper. It uses `ScrollTrigger.create({once:true})` to start a short staged reveal when the otherwise static diagram becomes visible; **Replay** reuses that same GSAP timeline. It does not replace native scrolling, pin sections, or load `ScrollSmoother`. The wrapper's children (and checkout disclaimer) are server-rendered; there is no initial `opacity:0`. The replay button is hidden by the existing route CSS for reduced-motion visitors. The 4 December candidate defers starting transforms until playback, uses smaller transform-only movements and consumes the once-only trigger on explicit replay.

In the two event studios, playback is **opt-in** through Play/Pause buttons and advances existing local React step state at a measured cadence. During automatic playback, fast-updating headings and status regions set `aria-live="off"` to avoid repeated screen-reader announcements; manually selected stages return to polite announcements. It stops on scenario changes, manual selection, the final stage or a trust/write failure. It has no API requests, timers beyond the active user-selected walkthrough, data collection or customer notification. In reduced-motion mode, the Play/Pause control is hidden but the Next and manual step controls remain available. The 4 December candidate also cancels active playback timers and restores manual state when the preference changes during a session; it does not restart playback automatically. Spend & Save intentionally has **no autoplay**, because its selected layer is an inspector, not an evidence of order completion.

## Installation and build conventions

The GitHub repository currently contains `package.json` but **does not track a `package-lock.json`**. Existing GitHub Actions and Vercel workflows use npm installation; this targeted change adds pinned direct dependencies in `package.json` without also introducing an unrelated full dependency-lock migration.

For local work:

```bash
npm install
npm test
npx tsc --noEmit
npm run build
```

The dependencies will be downloaded from npm during GitHub CI/Vercel preview builds. Do not commit a newly generated lockfile until the team adopts a lockfile policy. Direct version pinning is not a substitute for fully reproducible transitive dependencies.

## Maintenance and accessibility rules

1. Maintain exactly one public hero H1, and preserve `jrv2-hero-copy` for existing responsive styles and browser QA.
2. Never hide critical content until hydration. GSAP is enhancement only, not a dependency for navigation, SEO, or email links.
3. Use `useGSAP()` and scoped selectors; add `contextSafe()` if future user-event handlers create tweens after mounting.
4. Use `gsap.matchMedia()` for reduced motion. Respect users who change preferences during a session.
5. Keep animations decorative, lightweight, and local. Do not block native scrolling, keyboard focus, analytics consent choices, or the independent interactive labs.
6. Only register plugins that are actually used. `ScrollTrigger` is imported by the shipping architecture route and the draft lifecycle tour. Review bundle/performance costs before introducing Flip, DrawSVG, MotionPath, SplitText or ScrollSmoother; avoid scroll hijacking or pinning on this portfolio.
7. Keep source comments, `docs/JRV_DESIGN_SYSTEM.md`, and `CHANGELOG.md` aligned whenever the animation behaviour changes.

## Verification and release gate

- `tests/gsap-integration.test.mjs` safeguards pins, server-visible content and cleanup.
- `tests/gsap-hero-browser-qa.mjs` opens local Next.js pages in real Chrome at 390px with reduced motion and 1366px with full motion, checks the H1, links, layout, console exceptions, and transform cleanup.
- `tests/gsap-diagrams.test.mjs` checks SSR visibility, scoped motion, replay, reduced motion and fiction/failure safety. `tests/gsap-diagrams-browser-qa.mjs` visits all four routes with desktop and mobile reduced-motion contexts and tests real flow controls, invalid webhook stops and no client exceptions. CI retains all pre-existing browser suites and uploads diagram screenshots.
- Existing JRV SEO, safety, privacy, portfolio and desktop/mobile browser suites must pass.
- **Released evidence:** Approved PR #106 merged as `7ec6d0c3bc74142b091859b96675b162bcfc1933` from source `1c91d931cefe2672db5eb54fc2461a2a19e8f4a5`. [GitHub Actions 45782301947](https://github.com/bonvallite/developer-portfolio/actions/runs/45782301947) passed `validate` and the complete Chrome browser suite; the corresponding Vercel preview `dpl_4VysrqHHS8Bi4G4h45Gi9WVTQguF` was READY. Production deployment `dpl_3vENrX4TXaUPDbVqMj9K3sXWGsnk` confirmed READY on www and apex. These tests confirm the reviewed implementation, not production integrations or every assistive technology.
- The deployment changes only this Next.js portfolio. Shopify themes, Cloudflare Workers, customer notifications, real order data and analytics configuration are unchanged.

## Possible later work

After reviewing the four diagrams and foundation, separate PRs may explore richer SVG route tracing or Flip motion for fictional B2B UI transitions. Do not add animation across all products indiscriminately: prioritise relationships a static diagram cannot explain as clearly. The interactive case studies remain illustrative, not live system traces.

## 27 November 2026 — lifecycle studio candidate

Adds scoped MotionPathPlugin packet travel on the existing systems engineering route. React owns trace navigation; motion follows the selected edge and reverts on changes. No scroll pinning or new dependency. See [Lifecycle studio](LOGISTICS_LIFECYCLE_STUDIO.md) for scope and pending verification.

Phase 2 candidate: the read-only architecture tour uses scoped ScrollTrigger chapter observers on desktop and MotionPathPlugin with matchMedia cleanup. CSS sticky positioning preserves native scroll; mobile and reduced-motion retain chapter buttons and static descriptions. Shared SVG markers are instance-specific. Dedicated lifecycle browser QA is included.

Phase 3 candidate: WorkerFunctionLab uses scoped useGSAP and matchMedia to highlight the validated local execution result and connection lines after explicit Run. It never executes a function from animation or scroll. Reduced motion and normal JSON inspection remain available.

Phase 4 candidate: MetafieldExplorer uses scoped useGSAP and matchMedia for a short detail-panel transition after field or scenario selection. The snapshot model owns all simulated write outcomes; animation cannot perform a mutation. Reduced motion preserves all field and stage controls.

Phase 5 candidate: SecurityLab animates only selected completed local security trace steps with scoped useGSAP, MotionPathPlugin and matchMedia. Cryptographic execution is initiated explicitly and independent of GSAP; stale asynchronous results are ignored after scenario changes. Reduced motion retains all inputs, trace controls and results.

Phase 6 candidate: ApiPlayground uses scoped useGSAP and matchMedia for short result and trace transitions after explicit local execution. Animation neither executes requests nor writes state. Stale asynchronous responses are ignored after controls change.

Phase 7 candidate: FreightJourney uses scoped useGSAP, matchMedia and explicit playback/manual selection. The computed event trace selects the final schematic truck position; GSAP animates relative displacement, carton appearance and scan feedback only. Reduced motion retains static positions and all manual stages; no live vehicle telemetry or operations occur.

Phase 8 candidate: NotificationStudio uses scoped useGSAP and matchMedia for message and data-path transitions. Fixed LiquidJS rendering reads the local snapshot independently of motion; no send or real schedule. FreightJourney event callback annotations correct the Phase 7 TypeScript failure. Revalidation pending.

Phase 9 candidate: RecoveryLab uses scoped useGSAP and matchMedia for a short latest-incident transition. Explicit reducer actions alone change the local state and virtual clock. No animation triggers retries, provider writes or scheduling; reduced motion retains all actions.

Phase 10 candidate: native chapter anchors retain existing scoped motion controllers and reduced-motion controls. Recovery state contract fixes TypeScript inference without changing animation behaviour. Existing dedicated motion tests remain and whole-page navigation QA is added.


## 4 December 2026 — Hallmark Phase 6 candidate

Preserve all existing GSAP dependency pins and scoped React ownership. Hero lead-only motion (6px, 0.32s), selected-stage transforms (scale 0.985, 0.28s; detail 4px, 0.24s), shorter shipping sequence with deferred initial values and no brightness filters, and runtime playback cancellation for the two event studios. Node inspection also pauses the systems walkthrough. No scroll hijack, new plugin, client data or business-rule change. Existing bespoke lifecycle animations were not rewritten. Source and browser regression checks added; exact-head CI and visual comparison pending. See [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/), [GSAP React](https://gsap.com/resources/React/) and [fromTo](https://gsap.com/docs/v3/GSAP/gsap.fromTo()/).


## 5 December 2026 — Hallmark motion publication

PR #125 published the previously documented Phase 6 changes without new GSAP dependencies. Exact candidate `a6245ffffbbee021c0fa0b7de8bb83f938961c65` passed the full portfolio browser suite 47424039212, including the dedicated GSAP and runtime reduced-motion assertions. Live cross-browser run 47426585886 passed all three engines with reduced motion enabled. This verifies the audited states, not full-motion smoothness on physical devices. No application code changed in this release-documentation commit.

## 11 December 2026 — Local Delivery diagram walkthroughs (PR #127 candidate)

Two page-local `LocalDeliveryMotion.tsx` client wrappers enhance the existing server-rendered `LocalDeliveryArchitecture.tsx` figures. The routing walkthrough follows one of local, carrier or address-review paths. The separate staff walkthrough follows dispatch, confirmed delivery, conflicting request or exhausted-retry paths. React owns the selected scenario, bounded step and explicit Play/Pause, Previous, Next and Reset controls. The selected node is outlined immediately; a short scoped GSAP timeline emphasises its marker and the control's current-stage cue. The cadence is illustrative, not a production queue delay. Playback never traverses a rejected path into a successful fulfilment event. No live request, notification, private configuration or customer data.

Use the existing `gsap@3.15.1` and `@gsap/react@2.1.2` pins. `useGSAP`, `gsap.matchMedia()`, `revertOnUpdate` and cleanup of the local marker, preference listener and playback timer isolate motion from all other case studies. The static figures and semantic lists remain available without client JavaScript; controls are initially disabled until hydration. Reduced-motion visitors retain manual selection and state feedback without transforms or playback; a preference change stops playback and does not restart it automatically. No new plugin, scroll hijack, content hiding or dependencies. Official reference: [GSAP React](https://github.com/greensock/react), [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/).

Source and browser coverage is added to the existing carrier system suites. Exact-head CI, responsive rendering, keyboard, runtime preference cancellation, failure paths and transform cleanup remain acceptance checks. Previous PR #127 run 48676557767 failed on two stale documentation assertions, and run 48676557863 reported Hallmark static 621 FAIL / 368 REFLEX / 23 WARN and rendered 1 FAIL / 11 REFLEX / 4 WARN. Those diagnostics apply to the earlier candidate, not this revision. No audit waiver or production release.

### 11 December 2026 — Local Delivery rendered QA follow-up

At `4a52443`, portfolio validation 48677494523 passed 274 Node tests, 16 Python tests, safety/SEO checks and the production build. Existing GSAP hero and project diagram browser suites passed; the new CartonCloud interaction suite stopped at a `:focus-visible` assertion after pointer interaction and programmatic focus. Correct the test to use genuine Tab navigation and retain its focus assertion. Shorten action labels and strengthen select borders after reviewing Hallmark capture 16468953914 (run 48677494496). The new browser assertions cover real keyboard focus, reduced-motion transform cleanup, computed select boundary contrast and 320px control fit. No motion timing, plugin, scenario or operational changes. Revalidation pending.

## 11 December 2026 — Black Friday performance story candidate

Extend the previously published commercial section with two accessible, relative-data charts and a semantic launch journey. The small CampaignMotion client wrapper accepts complete server-rendered children. Existing pinned GSAP and React hook animate only chart-fill scaleX and decorative stage-marker scale, with deferred start values, finite easing and per-figure replay. IntersectionObserver triggers each figure once; local listeners and observers are disposed on preference changes and unmount. matchMedia reverts animations and restores static marks. Reduced motion and no JavaScript retain all values and stages, without replay controls. No text count-up, scroll hijack, new plugin, tracking, dependency or merchant data connection. Existing homepage hero behaviour is untouched. Added regression checks for 320px to desktop layout, replay, runtime preference cancellation, transform cleanup and no-JavaScript data. Exact-head build, browser and Hallmark verification pending. See [GSAP React](https://github.com/greensock/react) and [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/).

### 11 December 2026 — Curated hero-phase diagram

An additional historical phase figure uses the existing CampaignMotion group contract and decorative stage-marker animation, with its own Replay hero phases control. The three content windows are static explanatory date labels, not executable date-selection logic or a live promotion. No animation-controller behavioural change, new plugin, dependency, hidden data or tracking. Extended browser checks cover phase replay, runtime reduced-motion cancellation, 44px controls, narrow layouts and no-JavaScript visibility. Exact-head CI pending. See [GSAP React](https://github.com/greensock/react).

### 11 December 2026 — Acquisition and rollout figures

The existing CampaignMotion contract now also handles the static two-path acquisition figure and the public pricing rollout input figure. Each has a distinct replay control and decorative stage markers. The source lists are complete on the server. No new animation code, signup handling, live discount logic, tracking, dependency or scroll control. Extended browser assertions check each group, replay, cancellation, control size and no-JavaScript fallback. Exact candidate testing remains pending.

### 11 December 2026 — Shared campaign story and standalone route

The full six-group CampaignCaseStudy is server-rendered in the homepage section and /projects/black-friday-case-study. Each route mounts its own existing CampaignMotion owner; no behaviour, dependency, playback timing or motion preference change. The five native chapter anchors and cross-route links work without JavaScript. Extended browser tests exercise the standalone route at 320px, 390px and 1366px, replay and reduced-motion cancellation, and both routes without JavaScript. Exact-head results pending.

### 11 December 2026 — Visual mock-up connector enhancement

The shared campaign figures retain the existing scoped CampaignMotion owner, finite chart and marker animations, and per-figure replay. Decorative SVG connectors in the access and pricing diagrams now animate scaleY before the markers, with deferred start values and transform cleanup. The same matchMedia context reverts them on reduced motion and unmount; no text or diagram state depends on animation. Connectors are hidden on narrow layouts where static list order communicates the paths. The illustrative hero image and device drawing remain static. No new dependency or global animation state. Exact-head browser tests pending.

### 11 December 2026 — Commercial evidence charts

The shared CampaignCaseStudy now has eight independently owned figures. The three disjoint period segments and five comparative growth bars reuse the existing data-campaign-bar contract. All values and labels remain in static HTML, with no new animation plugin or runtime calculation of campaign attribution. The intro has no entrance animation and its result remains immediately readable. Tests cover both routes, replay of the period figure, cancellation, no-JavaScript content and preserved original groups. Exact-head browser evidence pending.

### 11 December 2026 — Daily sales and form-performance motion

The shared CampaignCaseStudy now includes ten independently replayed figures. Form-rate bars use the existing horizontal contract; the 30 daily indexed columns use bottom-origin scaleY with a short finite stagger and transform cleanup. Both retain final-state server markup, readable labels and native data disclosure without JavaScript. The optional template and rollout simulations use local React state, native details and buttons rather than extra motion or plugins. They are not commerce connections. Extended browser checks exercise keyboard phase selection, viewport selection, rollout steps, daily replay, preference changes and static fallback. Exact candidate CI remains pending.

### 11 December 2026 — Release-readiness coverage

Retain the same ten GSAP figure groups and two local-state simulations. Methodology disclosures do not own animations; their readable server content remains reachable without JavaScript. Refine percentage rendering to contiguous text and extend existing browser checks to distinguish commercial context metrics from the two email metrics, plus native methodology disclosure and expanded-state accessibility. Animation lifecycle and dependencies are unchanged. Previous candidate built successfully, but rendered SEO assertions blocked its full browser suite; revised exact-head checks remain pending.

### Approved next campaign motion revision (11 December 2026)

[Campaign animation specification](CAMPAIGN_ANIMATION_SPEC.md) authorises a future scoped count-up and diagram enhancement with accessible static final values. Existing production motion remains unchanged until implementation and QA. The earlier decorative-only rule describes the current implementation, not the approved future revision.

## 11 December 2026 — Black Friday case study animation enhancements

The shared `CampaignCaseStudy` renders complete final-state markup on both routes. `CampaignVisuals` reserves the final digit width, exposes the verified value to assistive technology throughout playback and marks its animated duplicate as hidden from assistive technology. The daily data table stays stable as a reference. Calendars and schematic diagrams retain visible dates and labels. Common-scale case study bars are decorative comparisons, with their values exposed as ordinary text. The period chart uses normalised SVG strokes for the three non-overlapping windows and a text legend sourced from the same values.

`CampaignMotion` owns one finite timeline and one viewport observer per group inside `useGSAP()` and `gsap.matchMedia()`. The observer plays once on entry, and the native Replay button restarts the same timeline and consumes the trigger. Count and fill tweens use 1.8 seconds and a 100 ms stagger. The lead and clockwise complete doughnut use 2.2 seconds. The calendar clocks one day every 220 ms. Pause and Resume let visitors stop the only automatic sequence longer than five seconds. The hero paths trace over 1.4 seconds, followed by a 500 ms preview transition. Stages in the pricing example transition the illustrative index over 1.4 seconds per move. React owns selection in each schematic and the parent timeline receives changes after the new state is rendered. Fills use origin-based transforms and arcs use SVG dash lengths. Count-ups preserve signs and decimal places and transition from the JRV muted token to Electric Teal or Ember. Preference changes and unmount revert inline styles and SVG attributes, restore the precise text, and disconnect observers and listeners. Replay is hidden while reduced motion is active or JavaScript is unavailable. Existing GSAP versions, consent and operational boundaries remain in effect.

See the [approved storyboard](CAMPAIGN_ANIMATION_SPEC.md), [GSAP React](https://github.com/greensock/react), [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/), and [Chrome motion guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md).


## 12 December 2026 — Homepage story motion preview

`StoryMotion` (originally `HomeStoryMotion`) gives four homepage illustrations a local `useGSAP()` timeline. The storefront journey and the systems event flow play in reading order. The conceptual theme roles draw together, and selecting an approach stage draws that stage’s activity cues. Each viewport entry is consumed after playback or replay. The systems signal uses the layout’s horizontal or vertical axis, and ends after its first pass. Static diagrams retain their labels and final accents. The storefront and project activity icons stay fixed while the cue animates, and the replay icon sits beside the control’s text. Runtime reduced motion reverts inline cues and leaves manual selection available. Charts and consent behaviour across the portfolio keep their existing owners.

See [Chrome motion guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md) and [GSAP React](https://github.com/greensock/react).

## 12 December 2026 — Project-page story motion preview

The shared homepage motion controller exposes a project surface for existing explanatory figures. Project groups use a scoped IntersectionObserver, a finite cue timeline and their own labelled Replay control. CSS sets static accent geometry before hydration. GSAP’s media context reverts cue state when the motion preference changes. The B2B diagram redraws the selected pricing context, and the communication timeline draws the current stage only. Replay leaves purchase, eligibility, fulfilment and notification state with their existing models. The theme architecture’s older one-time entrance is replaced by shared playback for the five roles, with text and controls visible throughout.

The eleven routes and stable preview anchors are listed in the preview pull request. Browser checks cover every project story at desktop and mobile widths, preservation of selected state, runtime reduced motion and static rendering. See [Chrome motion guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md).

## 12 December 2026 — Analytics Lab purchase comparison preview

`PurchaseReconciliation` uses the shared `StoryMotion` timeline with 420 ms between the source bars, explanation accent and gap highlight. Both bars use the larger input as their scale maximum and share one GSAP cue. The original Shopify-minus-GA4 calculation and Shopify percentage update directly from the inputs. Replay only runs the decorative cues. Reduced motion reverts the cues, hides replay, and keeps all inputs, definitions and outputs available. See [Chrome motion guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md).

## 12 December 2026 — Shipping sample-cart trace preview

`ShippingRateTrace` computes a local fictional rate or an unavailable outcome from the selected cart. The shared `StoryMotion` timeline plays the visited checks with 400 ms between cues. Unsupported zones end at the zone check. The final cue identifies the deciding rule, with no later checks animated. Selecting a cart updates the result immediately and plays its cues with full motion enabled. Replay retains the selection, and reduced motion leaves the selector and result usable. The default trace is server-rendered. The separate architecture illustration keeps its existing ScrollTrigger controller.

## 12 December 2026 — Spend & Save reward handoff preview

`RewardHandoff` loads Flip on demand during an eligible simulated checkout with full motion enabled. Stable Flip IDs match each cart preview marker with its order row. The handoff runs for 600 ms, with 80 ms between gifts when both qualify. React mounts the confirmed rows at the existing commit gate. Replay measures the same markers at their current positions and animates the existing rows without changing the committed order, basket subtotal or email step. Reduced-motion changes or a reset remove active transforms.

## 12 December 2026 — Carrier callback comparison preview

`CallbackComparison` uses `StoryMotion` with 400 ms between reached stages. A valid fictional callback reaches the simulated Shopify write. The proposed duplicate guard stops at the event ID check, and the rejected callback stops at signature verification. Unreached stages never contribute a cue. Replay preserves the selected result, while reduced motion presents the same path without playback. The original manual callback walkthrough retains its evidence about repeat events.

## 12 December 2026 — Homepage review motion preview

`HomeClientReviews` uses the shared `StoryMotion` viewport and replay controller. Six decorative rules scale across the featured quote, the four supporting reviews and the performance feedback. Each cue lasts 460 ms, with 160 ms between starts. The native replay button restarts the sequence. Reduced motion interrupts playback and restores the completed accents. The quote text, dates, bullets and headings remain server-rendered and stationary throughout. See [Chrome motion guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md).

## 12 December 2026 — Client and performance review split

The homepage review sequence now animates five accent rules, one for each client quote. The Experience page uses the same StoryMotion controller in project mode to animate the accents on John and Leanne’s feedback cards. Each section has its own replay button. The text stays stationary and server-rendered with reduced motion or JavaScript disabled.

## 12 December 2026 — Conversion Audit cart diagnosis preview

`CartDiagnosis` uses the shared `StoryMotion` controller with 320 ms between reached stages. The broken-cart path stops at Shopify and the missing-event path reaches GA4. Selection updates the evidence and fix immediately. Replay only restarts the accent and connectors, which run vertically on mobile. Reduced motion restores the complete selected trace. The server-rendered broken-cart example remains readable without JavaScript. Both examples are fictional and use local state without cart writes or analytics events.

## 12 December 2026 — Data Extraction Automation coverage preview

`ExtractionCoverage` uses the shared `StoryMotion` viewport, selection and replay controller. The three GA4 page cues, three Search Console date cues and manifest cue start 250 ms apart. The simulated missing window receives an Ember accent, while the later returned window remains in the trace. Toggling the checkbox updates coverage immediately and replay preserves that selection. Reduced motion restores the static cues and the default partial handover is server-rendered. This fixture makes no provider requests.

## 12 December 2026 — Eve Curls market change preview

`MarketPreview` owns the current and previous markets. `MarketChangeMotion` loads Flip after the first switch for visitors with full motion enabled. It measures each highlight in the previous column and restores the current layout before painting. Changed values move their highlights over 500 ms with a 90 ms stagger. Replay measures the same comparison at the current viewport width and keeps the selected market. A shared currency has no moving highlight. Reduced-motion changes finish active transforms, hide replay and keep the comparison available. All catalogue, price, and checkout values remain fictional.
