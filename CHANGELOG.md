## 27 December 2026 — FengShui warm cream and gold editorial identity

- Target: public JRV portfolio `/FengShui`; prior production/rollback PR #160 merge `c1696b2c91ebd6d359fed70f2cde5fc67845700f`.
- Affected: `app/FengShui/page.tsx`, `app/FengShui/reading.module.css`, `app/FengShui/fonts/{CormorantGaramond,DMSans}.woff2`, separate OFL notices and font README, `app/globals.css` (comment only), `tests/reading-menu.test.mjs`, `tests/reading-menu-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- Apply owner-approved cream/gold palette, Cormorant Garamond and DM Sans typography, understated ruled cards and VIP cinnabar. Fonts are official Google Fonts-derived Latin WOFF2 subsets with OFL licences and verified source blob hashes; Cormorant covers ₱, both cover digits; route-scoped `next/font/local` avoids third-party font requests. Retain expanded full-width packages, ordered inclusions, contact-first layout and existing copy feedback. Do not add the proposed WhatsApp pill or package actions. At 360px and below, adjust headline and digits, use 16px outer/contact-card side gutters, 6px number-field padding and a 48×52px icon target; retain 52px controls elsewhere, 16px package text and visible focus. Stack contact cards below 840px, aligning their breakpoint with the package interior columns. No root colour or font change, contact or privacy changes, new motion, or changes to content.
- Validation: verify source and font licence/data, targeted source tests, browser script syntax, exact-head full CI and screenshot geometry/readability at 320/390/768/840/1366px, actual local font load, contrast, number width, clipboard and one link/button. Initial exact-head build and engineering checks passed, but the 320px worst-case number-width assertion failed; widened the contact field and isolated the measurement to the actual font metrics, adding diagnostic widths. Revised browser checks passed at 320 and 390px but flagged a 768px tablet number-width constraint (191.48px text, 178px available); stack contact cards at tablet widths and assert the contact grid reflow. Final exact-head browser, preview and production verification pending; owner explicitly approved release after verification.

## 27 December 2026 — FengShui expanded package content and order guide

- Target: public JRV portfolio `/FengShui`; base/rollback production PR #159 merge `3c7c510d3ad0502943ebd0ca5989630e6a288dc9`.
- Affected: `app/FengShui/page.tsx`, `app/FengShui/reading.module.css`, `tests/reading-menu.test.mjs`, `tests/reading-menu-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- Replace abbreviated menu with owner-approved expanded copy and 35 numbered inclusions; four ordering steps and final optional/free reminder. Keep protective payment/private-chat copy and traditional-reading disclaimer. Owner explicitly confirmed no package buttons and approved live deployment after verification. Use wider editorial cards with inner desktop columns and sequential mobile layout. Do not change contact configuration, masked name, design tokens, noindex, consent boundary, paid prices or unrelated routes.
- Validation: focused source tests and browser script syntax, exact-head full CI and screenshot QA, preview and production checks. Results of the full pipeline are pending at candidate creation.

## 27 December 2026 — FengShui premium light editorial typography

- Target: JRV public developer portfolio `/FengShui`; based on owner-approved production PR #158 merge `303bba94` (rollback reference).
- Affected: `app/FengShui/reading.module.css`, `tests/reading-menu.test.mjs`, `tests/reading-menu-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- Refine the page into a clean light editorial surface with Apple/system-native fonts, responsive display headings, clear text contrast and generous spacing. Use existing cool paper/dark teal and scoped supporting colours rather than modifying the root palette. Preserve all reading content, exact link and copy control, 48px targets, masked name, code-style number/selection fallback, noindex, optional-analytics exclusion and all other portfolio routes.
- Validate exact-head responsive typography, actual computed text contrast, full 11-digit GCash fit, mobile and desktop screenshot/layout, clipboard and single-link/single-button invariants, zero optional analytics, full CI and production. Focused local source tests passed 4/4 and browser QA script syntax passed. Initial exact-head CI passed; manual 320px screenshot review identified Chromium viewport expansion to 329px due to the long Filipino heading. Refine the heading below 361px and test document scroll and layout width against the requested viewport, not the expanded inner width. Corrected exact-head CI, screenshots, preview and live verification pending.

## 27 December 2026 — FengShui information-only page correction

- Target: JRV public developer portfolio, based on released PR #157 merge `cfd4c9c`; rollback reference is that deployment.
- Affected: `app/FengShui/page.tsx`, `app/FengShui/reading.module.css`, `app/components/ConsentManager.tsx`, `app/layout.tsx`, `tests/reading-menu.test.mjs`, `tests/reading-menu-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- At owner's request, remove all five package action links and replace the filled WhatsApp action with a single underlined phone-number link. Preserve the code-copy icon, 48px tap targets, package details, payment safety/verification instructions, noindex and read-only GCash fallback. On this route only, do not mount optional analytics or privacy-choice controls; do not change the stored consent or consent logic elsewhere. A client transition from a document with vendor scripts reloads into the no-tracking route. No changes to production phone configuration or root tokens.
- Validation: targeted source and browser tests assert an exact document-wide count of one link and one button, no package actions, correct clipboard, WhatsApp destination, no overflow, zero optional analytics requests with fresh and previously opted-in browser state, and no changes to stored consent. Focused local source suite passed 3/3 and browser QA script syntax passed. Exact-head CI and preview/live checks pending; no actual message or payment submitted.

## 27 December 2026 — Approved /FengShui contact-first design and copy icon

- Target: JRV public developer portfolio PR #157, owner-approved revised design and production release after successful validation; prior main recovery `8c4ae93`.
- Affected: move `app/reading/{page.tsx,CopyNumber.tsx,reading.module.css}` to `app/FengShui/`; `app/components/QuickContactDock.tsx`, `app/sitemap.ts`, `next.config.ts`, `.env.example`, `tests/reading-menu.test.mjs`, `tests/reading-menu-browser-qa.mjs`, `tests/case-study-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- Follow the approved mock-up: compact heading, WhatsApp and GCash cards first, masked recipient name, PDF explanation, choices and free live-reading reminder. Replace the copy-text button with a 48px icon-only code-copy affordance; copy exact 11 local digits, report real success, and select the number on clipboard failure. Use scoped provider colours and preserve root tokens, noindex, no nav/sitemap link, consent and no unrelated dock. Keep the real number in server-only deployment configuration.
- Validation: prior candidate passed full validate job, preview returned HTTP 200 and desktop reading layout was reviewed, but old clipboard readback and mobile layout were not verified. New targeted source tests passed 2/2 locally and both browser QA scripts passed Node syntax checks. Candidate adds a real Chromium test at 320, 390 and 1366px, actual clipboard readback, intercepted WhatsApp activation (no external message), manual-copy fallback, noindex, geometry and screenshot evidence. Exact-head CI and preview must pass before merge; verify production route and configured destination after deploy. No real payment or message sent.

## 27 December 2026 — Unlisted personal reading menu candidate

- Target: JRV public developer portfolio, feature candidate based on main `8c4ae93`; production unchanged until separate release approval.
- Affected: `app/reading/page.tsx`, `app/reading/CopyNumber.tsx`, `app/reading/reading.module.css`, `app/components/QuickContactDock.tsx`, `app/sitemap.ts`, `next.config.ts`, `.env.example`, `tests/reading-menu.test.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- Add the owner's five PHP reading packages, free-live reminder, payment and PDF delivery instructions in Filipino, package-specific WhatsApp HTTPS click-to-chat messages and one-tap GCash copy with manual fallback. Use the canonical colour roles and native 48px controls. Keep the route unlinked and noindex; this is discoverability control, not confidentiality. Read the contact number from a server-only environment variable, reject malformed configuration and omit active payment/contact details if absent. No public Git phone value, automatic payment, personal detail collection or new tracking. Suppress the unrelated portfolio project dock on this route; preserve consent.
- Validation: source review and targeted Node reading-menu checks passed 2/2 locally; first CI source check rejected the personal-name title/footer; use the existing JRV wordmark instead, preserving the SEO guard. Revised exact-head CI, preview build and desktop/mobile browser verification required before production. Recovery: prior main commit `8c4ae93`.

## 19 December 2026 — Simplify Christmas evidence to overall sales

- Target: JRV public developer portfolio, based on production merged PR #155 (`858e136`). Owner requested one overall sales story, no channel labels or segmentation.
- Affected: `app/components/ChristmasSalesStory.tsx`, `tests/christmas-sales-story.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- Re-query overall Shopify Analytics metrics without channel filtering, recalculate weekly and calendar-date annual comparisons and all daily index values. Overall sales growth +155.76% week on week and +186.86% year on year; annual sales index 287 and daily scale maximum 550. Remove prior split-specific figures and wording, retain peak and comparable-day evidence, unchanged testimonial, design palette and relative-only privacy boundary.
- Validation: aggregate and seven daily rows reconcile for sales and orders in both Brisbane reporting weeks; Shopify reported year-on-year metrics verified. Focused local tests passed 2/2 and browser assertion syntax passed; updated browser tests prohibit channel split labels and check the correct values; release requires successful build and full browser checks.

## 19 December 2026 — Include completed telephone orders in Christmas performance

- Target: JRV public developer portfolio, based on merged PR #154 production `1549213`. Scope correction requested by owner; no Shopify changes.
- Affected: `app/components/ChristmasSalesStory.tsx`, `app/components/christmas-sales-story.css`, `tests/christmas-sales-story.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- Shopify Analytics reports Online Store and Draft Orders combined for the same two complete Brisbane weeks. Owner confirmed the Draft Orders sales are telesales; unconverted drafts are excluded. Replace the headline sales, order and average-order-value growth plus day-on-day and matched weekday comparisons; recalibrate both index series to the previous combined mean and a shared maximum of 500. Retain the separate Online Store and all-channel figures, add telesales contribution share, and identify 14 December as the combined peak. Keep authorised testimonial, design, existing animations and privacy boundaries unchanged.
- At owner's request, add separately scoped same-calendar-date year-on-year comparison against 12–18 December 2025, with combined sales, order and AOV percentage changes including the decline in AOV, the relative 2025 = 100 sales index, and an all-channel YoY context. Independently verified the 2025 date range using ShopifyQL; no raw figures in public source.
- Validation: ShopifyQL combined channel aggregate and daily totals reconcile for both weeks (sales and orders); relative indices and changes recalculated from source. Focused local source tests passed 2/2, browser QA syntax check passed; desktop/mobile browser assertions updated; exact-head build, safety scan and browser QA required before publishing.

## 19 December 2026 — Christmas ecommerce performance and client-team testimonial

- Target: JRV public developer portfolio, feature branch based on main `830d316`; production unchanged until release checks pass.
- Affected: `app/page.tsx`, `app/components/ChristmasSalesStory.tsx`, `app/components/christmas-sales-story.css`, `app/components/HomeClientReviews.tsx`, `app/components/home-client-reviews.css`, `tests/christmas-sales-story.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-hero-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog.
- Add relative-only Christmas lead-up evidence, matched weekday and day-on-day Online Store comparisons, channel distinction and a reciprocal link to one anonymised, explicitly authorised client-team excerpt in the existing testimonials section. Preserve historical reviews, Black Friday, all routes and consent. No absolute figures, private message metadata or raw reports, exclusive attribution, new dependencies or palette changes.
- Evidence: Shopify Analytics, two complete weeks (12–18 vs 5–11 December, Australia/Brisbane). Verified aggregate metrics and daily channel series; daily index uses the previous week's daily mean = 100 and is rounded before display; differences use underlying values. Owner confirmed client permission for relative metrics and a team-attributed quote.
- Validation: metric calculation and source review performed; focused local Node checks passed 2/2, and modified browser QA passed Node syntax check. Dedicated browser regression added. First candidate `f66ab9c`: [PR #154 checks](https://github.com/bonvallite/developer-portfolio/pull/154/checks) passed the complete validate job and homepage desktop/mobile checks; Vercel preview `dpl_AKk3CSKde9Aao7eBU5Zq62tCx2fh` READY, HTML HTTP 200. GSAP browser QA failed at the historic review-count assertion (6 vs 5). Scope all three playback, reduced-motion and static assertions to the five historic reviews plus the new static team quote; keep cue count and absence of performance feedback checks intact. The next candidate's changelog link triggered an Australian phone-number false positive in the existing publication scanner; reference the PR checks instead of the numeric run identifier. No scanner rule or allowlist change. Revised exact-head CI, visual review and production verification remain required before release. Candidate recovery: prior main commit `830d316`.

## 13 December 2026 — Black Friday case study image removal preview

- Remove the generated food image from the homepage and standalone case study. Place the result beside the headline on desktop and above the actions on mobile.

## 13 December 2026 — Homepage direct contact preview

- Add a compact row below the homepage portrait with LinkedIn, a WhatsApp project message draft, branded email and the confirmed public call number. Show JR Vallite beside the portrait on the homepage and Experience page.

## 13 December 2026 — Flexible pricing and availability preview

- Explain one-off gigs, scoped projects and ongoing part-time or full-time Shopify engagements beside the homepage enquiry form. Rates and terms are negotiable.
- Add part-time and full-time hiring availability and negotiable compensation to the Experience and Résumé contact areas.
- List 17 end-to-end Shopify services under four homepage categories, with links to the detailed service pages. Clarify that rates and terms depend on scope, services and support.

## 12 December 2026 — Client-focused portfolio preview

- Focus the homepage and case-study actions on Shopify projects. Move John and Leanne’s performance feedback to Experience, where visitors can follow the hiring and résumé links.
- Remove the cybersecurity training summary and subsea-cable event announcement from Experience and remove the homepage training link.
- Use the shared total of 11 storefront references on both pages. Experience includes the anonymised premium beef case study in that total and links to the complete named gallery on the homepage.

## 12 December 2026 — Homepage Black Friday result preview

- Headline the homepage proof point with +227% sales in November. Identify the store-wide October comparison, summarise the single-range Black Friday launch and link to the case study with the precise +227.4% figure.

## 12 December 2026 — Portfolio portrait and availability preview

- Show the owner’s studio portrait and Australian-hours availability on the homepage and Experience page. The portrait uses one shared responsive crop and is served from the portfolio.

## 12 December 2026 — Web3Forms delivery correction

- Send project enquiries directly from the browser using Web3Forms’ supported submission method. Keep the public form identifier in deployment configuration, retain the branded fallback email and confirm success only after provider acceptance.

## 12 December 2026 — Merchant enquiry and booking preview

- Add a shared project enquiry form and a 15-minute booking control to the homepage and all four service pages. Keep direct email as a fallback and route hiring enquiries to Experience and Résumé.
- Validate enquiries on the server, forward the brief to Web3Forms, and return a confirmation only when the provider accepts the submission. Preview submissions never send messages.

## 12 December 2026 — Eve Curls market change preview

- Compare the previous and current market’s catalogue, currency and checkout label when a visitor switches markets. Show when two markets share the same currency.
- Use GSAP Flip to move the highlight to each changed value. Replay preserves the current market, and reduced motion shows the comparison immediately.

## 12 December 2026 — Data Extraction Automation coverage preview

- Trace fictional GA4 row offsets and Search Console date windows into a handover manifest that flags a missing chunk and identifies the range to retry.
- Replay the selected coverage example and immediately show its static evidence under reduced motion.

## 12 December 2026 — Conversion Audit cart diagnosis preview

- Compare a fictional broken Add to Cart and a missing GA4 event. Trace the shopper action, Shopify result and analytics evidence, then show the fix and how to verify it.
- Animate the reached stages with GSAP. Replay preserves the selected case, and reduced motion shows the same evidence immediately.

## 12 December 2026 — Homepage review motion preview

- Animate the lead quote accent, supporting review rules and performance feedback in reading order when the section enters the viewport. Add local replay and retain a complete static view with reduced motion or no JavaScript.

## 12 December 2026 — Homepage client reviews preview

- Add five dated client review excerpts as readable homepage text. Lead with Alan A’s Shopify recommendation.
- Add JR’s reflection on his performance reviews and technical contributions, with separate sections for John and Leanne and one bullet per point.

## 12 December 2026 — Carrier callback comparison preview

- Compare a fictional valid callback, duplicate event and invalid signature. The duplicate example illustrates a proposed event-ID safeguard and preserves the reviewed callback behaviour in the manual walkthrough.
- Animate only the checks reached by the selected callback. Retain replay, reduced motion and the complete static comparison.

## 12 December 2026 — Spend & Save reward handoff preview

- Keep the eligible cart rewards in a compact preview beside the simulated order. Move each confirmed reward into its order row with GSAP Flip when the simulated edit is committed.
- Replay the movement without advancing the workflow. Keep the cart, order and email gates independent of motion, with a static transition for reduced-motion visitors.

## 12 December 2026 — Shipping sample-cart trace preview

- Add six fictional carts to the Shipping Integration case study. Follow delivery-zone, cart-type and rate checks to a labelled deciding rule and an illustrative checkout rate or unavailable outcome.
- Use the shared GSAP replay and reduced-motion pattern for the visited checks. Keep the original architecture, validation matrix and sampled-order evidence.

## 12 December 2026 — Analytics Lab purchase comparison preview

- Show editable Shopify and GA4 totals on a shared scale. Explain how orders and purchase events can differ and highlight the signed difference as a number and as a share of Shopify orders.
- Sequence the source bars, explanation accent and gap highlight once on viewport entry. Keep keyboard replay, runtime reduced-motion cancellation and a complete static view.

## 12 December 2026 — Anonymised project identities

- Describe the premium beef projects as work for a Wagyu and Angus company. Keep the named storefront and its images in the homepage website gallery.
- Use Carrier System in portfolio case studies, diagrams, sample data and linked technical documentation. Publish the earlier case study at `/carrier-system-integration` and redirect its former URL.
- Preserve the two integration stories, fictional demo rules and existing animation controls.

## 12 December 2026 — Project case study motion preview

- Extend the shared viewport and replay pattern to eleven project case studies. Add labelled Lucide accents where the diagram benefits, with a complete static view and runtime reduced-motion support.
- Sequence existing customer journeys, data handover and diagnosis diagrams. Related architecture roles draw together. B2B and customer communication cues reflect the selected demonstration state.
- Validate mobile and desktop replay, static rendering, responsive figures and consent boundaries in the project-motion browser check. Preview for owner review.

## 12 December 2026 — Homepage hero copy motion preview

- Sequence the experience label and two headline phrases in the scoped GSAP entrance. Preserve the existing lead movement, hero copy, type scale and focus anchors.
- Start once on viewport entry and provide a keyboard-accessible replay control. Reduced motion and no JavaScript show the complete hero in its static position.

## 12 December 2026 — Homepage order trace and pricing comparison preview

- Trace a fictional Shopify order through the existing Worker, CartonCloud and Shopify write-back diagram, ending at the conditional native notification. Play once on viewport entry and offer keyboard and touch replay.
- Add Retail and B2B pricing contexts to the homepage workbench. Preserve the initial B2B basket and thresholds. GSAP Flip moves the selection indicator and rebalances the summary while prices update immediately. Replay keeps the current context and quantities.
- Keep the architecture and pricing readable with reduced motion. Update the JRV Design System, GSAP guide and browser checks for both interactions.

## 12 December 2026 — Homepage story motion and icons

- Add viewport playback and local replay to the storefront journey, conceptual theme roles, systems event flow and selected project approach activities. Keep the existing labelled diagrams and content visible in the server rendering. Replace the systems loop with a finite signal, and make runtime reduced motion restore static cues.
- Update the JRV Design System and GSAP integration guide. Extend browser coverage for keyboard replay, static rendering, mobile and desktop, and live motion preference changes. The owner approved the homepage preview and requested contextual Lucide icons for the storefront stages, project activities and Replay controls. The final release candidate and validation are recorded on PR #131.

## 2026-12-11 — Approved campaign animation specification

- Target: JRV portfolio documentation. Record approved storyboard, exact public metrics, timing, colour roles, accessibility and release criteria in `docs/CAMPAIGN_ANIMATION_SPEC.md`; link from `AGENTS.md`, `docs/JRV_DESIGN_SYSTEM.md` and `docs/GSAP_INTEGRATION.md`.
- Documentation only; no runtime code, dependencies, Shopify settings or metrics changed. Standalone mock-ups, inline implementation comments, runtime implementation and browser validation remain pending. Existing documentation read before append; remote verification follows commit.

## 2026-12-11 — Campaign release-readiness and evidence disclosure refinement (PR #129 candidate)

- Target: portfolio feature branch, parent `99f9909`. Vercel preview READY at that commit. [Portfolio checks 48747685615](https://github.com/bonvallite/developer-portfolio/actions/runs/48747685615) passed 276 Node / 16 Python tests, build and source checks; rendered SEO metric assertion failed and dependent browser QA was skipped. Address likely fragmented dynamic percentage labels with one text expression and strengthen rendered HTML assertions to exclude script payloads and normalise React comments. Fix stale context-metric locator to test four commercial and two email metrics separately. [Accessibility/cross-browser 48747685670](https://github.com/bonvallite/developer-portfolio/actions/runs/48747685670) passed 21 candidate samples with zero axe violations. Extend the candidate-only audit to expanded template, rollout, daily table and methodology states, keyboard selection, eight computed text-contrast samples per viewport, no overflow, runtime errors or pre-consent tracking.
- Review [Hallmark 48747685570](https://github.com/bonvallite/developer-portfolio/actions/runs/48747685570), artefact 16501936249: static 500 FAIL / 447 REFLEX / 26 WARN, homepage 2 FAIL / 9 REFLEX / 4 WARN, standalone 2 FAIL / 4 REFLEX. Rendered images locate density at the results-to-methodology transition (278 words on standalone screen, 302 homepage), and four standalone hero text blocks before actions. Refine the shared hero (move role paragraph and sales multiple to launch strategy; align artwork), compact mobile nav spacing, keep attribution caveat visible, add evidence-source summary and two native methodology disclosures preserving all original reporting prose. Correct straight apostrophe in simulation copy. No evidence removal, waiver of Hallmark findings, change to data, GSAP behaviour, tokens, consent, routes or dependencies.
- Contrast review of canonical solid token pairs: foreground/background 16.60:1, muted/surface 7.81:1, teal/surface 7.08:1, light teal/surface 9.93:1, dark text/Ember 7.66:1, Ember focus/surface 6.09:1; representative source calculation only, not full compliance. Build comparison: prior 01d93bc homepage 144 kB, standalone 135 kB first-load JS; 99f9909 homepage 145 kB, standalone 136 kB. Add the campaign route to the existing local synthetic performance sample set. No real-user CWV or Vercel network claim.
- Files: `app/components/CampaignCaseStudy.tsx`, `app/components/CampaignExamples.tsx`, `app/cinematic-home.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-hero-browser-qa.mjs`, `tests/seo-rendered-metadata.mjs`, `tests/live-production-audit.mjs`, `tests/performance-lab-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/GSAP_INTEGRATION.md` and this changelog. Pre-commit source preservation and changed-line safety checks performed. Full exact-head CI, expanded accessibility, performance and visual verification, unresolved Hallmark diagnostics and client publication permission are release gates. No Shopify change, merge, production release or published version change.

## 11 December 2026 — Black Friday case study animation enhancements

The homepage and `/projects/black-friday-case-study` share count-ups, the animated November calendar, the Brisbane-date hero-state diagram, the pricing release timeframe and flow, comparative bars and the three-period sales doughnut. Each group plays once on viewport entry and has keyboard-accessible replay. Follow the approved storyboard in `docs/CAMPAIGN_ANIMATION_SPEC.md`, including the 6.6-second calendar with Pause and Resume, the selectable desktop/mobile hero states, the four release stages and fictional pricing index, the 2.2-second headline and doughnut, and the 1.8-second evidence counters and bar fills. Verified values, reporting bases, native disclosures and the two local simulations remain available with reduced motion or without JavaScript. Existing dependencies and consent protections are preserved.

- **Implementation** in `app/components/CampaignCaseStudy.tsx`, `CampaignVisuals.tsx`, `CampaignSchematics.tsx`, `CampaignMotion.tsx` and `app/cinematic-home.css`.
- **Documentation** in `docs/JRV_DESIGN_SYSTEM.md` and `docs/GSAP_INTEGRATION.md`.
- **Validation** in the cinematic-home and GSAP source tests, homepage and GSAP browser suites, and the production browser audit. The original candidate passed local source and rendered SEO checks, safety scan, 276 Node tests, 16 Python tests, TypeScript and the production build. Validation of the integrated storyboard, exact-head CI, Vercel preview and production verification are tracked on PR #130. Production recovery reference before this change is the approved documentation revision `bc0f1fd`, which has the same application source as `b6a32cf`.


## 2026-12-11 — Verified campaign trajectory, acquisition evidence and explanatory simulations (PR #129 candidate)

- Target: JRV portfolio feature branch, parent `01d93bc`. Previous validate job passed [Portfolio checks 48746582784](https://github.com/bonvallite/developer-portfolio/actions/runs/48746582784); the full browser job was running when inspected. [Candidate accessibility/cross-browser audit 48746582672](https://github.com/bonvallite/developer-portfolio/actions/runs/48746582672) passed, including 21 candidate samples with zero axe violations. [Hallmark 48746582857](https://github.com/bonvallite/developer-portfolio/actions/runs/48746582857), artefact 16500689024, reports 500 static FAIL / 447 REFLEX / 24 WARN, homepage 2 FAIL / 9 REFLEX / 4 WARN and standalone 2 FAIL / 4 REFLEX. Two standalone failures remain (224 words on one screen and four hero text blocks before actions); no waiver or claim of resolution.
- Read-only evidence retrieval: ShopifyQL daily total sales for 1 to 30 November, Australia/Brisbane, returned all 30 dates; reconcile against the separate monthly total. Normalise each day to the highest November day (30 November = 100), rounded to whole indices. Add the animated 30-day chart, three milestone values and native data-table disclosure. Klaviyo November form-values reports cover two early-access and two public-campaign forms (desktop and mobile); combine submissions/views by phase and round to 5.3% / 4.7%, 4.8% overall. Matching November campaign-email report supports delivery-weighted open and click rates of 34.1% and 1.4%. Aggregate submissions are events, not distinct subscribers; do not claim causal or incremental revenue. No raw amounts, exact event/customer counts, private identifiers, audience lists or reports published.
- Add optional historical template-phase/viewport and rollout step simulations with native disclosures, local state and visible pressed controls; preserve original static diagrams and all existing metrics, chapters, artwork, consent, links and data definitions. Extend scoped GSAP for vertical daily columns; no new package, tracking, live form or Shopify theme changes. Correct measurement-boundary copy to reflect the newly verified engagement evidence. Use existing palette and 44px controls, static-first fallback.
- Files: `app/components/CampaignCaseStudy.tsx`, `app/components/CampaignExamples.tsx`, `app/components/CampaignMotion.tsx`, `app/cinematic-home.css`, `tests/cinematic-home.test.mjs`, `tests/gsap-integration.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-hero-browser-qa.mjs`, `tests/seo-rendered-metadata.mjs`, `.github/workflows/hallmark-candidate-audit.yml`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/GSAP_INTEGRATION.md` and this changelog. Pre-commit evidence and preservation checks performed; exact-head tests, render review, manual contrast, measured performance and client publication permission pending. No merge, deployment to production or published design-system version change.

## 2026-12-11 — Black Friday audit remediation and expanded commercial evidence (PR #129 candidate)

- Target: JRV portfolio branch, parent `d18d232`. [Portfolio checks 48744675987](https://github.com/bonvallite/developer-portfolio/actions/runs/48744675987) passed the full suite (276 Node tests, 16 Python tests, 386-file safety scan, 29-route SEO and browser QA). [Candidate audit 48744675997](https://github.com/bonvallite/developer-portfolio/actions/runs/48744675997) failed three serious label-content-name-mismatch findings on the standalone brand link (320/390/1366px); all live production browser jobs passed. [Hallmark 48744676003](https://github.com/bonvallite/developer-portfolio/actions/runs/48744676003) static 500 FAIL / 447 REFLEX / 24 WARN, homepage 2 FAIL / 10 REFLEX / 4 WARN, standalone 2 FAIL / 4 REFLEX. Local rendered findings include dense acquisition text, excessive introductory text blocks and a 320px CTA wrap. Remove the brand aria-label so the visible name is authoritative, add visible focus, move the primary result next to the heading in reading order, shorten both homepage case-study CTAs, give the two acquisition diagrams separate paired layouts and use a solid canonical intro surface. No waiver of unrelated findings.
- Add report-grounded commercial challenge, individual contribution within the team, three non-overlapping November sales-window shares (35.5/41.8/22.7%), growth comparisons and four separate-context metrics (38.0/82.8/93.5/25.5%). The three window shares are derived from unrounded monthly and period total sales in the November report p. 2; the contextual measures use pp. 2, 3, 5. Distinguish paid non-cancelled basket analysis from all-orders AOV growth; do not infer subscriber acquisition, profit or causation. Clarify no promo code was required for public pricing, not that codes were never used. Retain all prior metrics, original six figures, five chapters, artwork, CTA destinations and services; add two finite static-first GSAP figures without changing the controller's runtime behaviour. Report-grounded measurement limits and post-campaign priorities are not claims of completed remediation. No raw financial values, exact customer counts, merchant identity, private report or offer terms.
- Files: `app/components/CampaignCaseStudy.tsx`, `app/components/CampaignMotion.tsx` (documentation only), `app/projects/black-friday-case-study/page.tsx`, `app/cinematic-home.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-hero-browser-qa.mjs`, `tests/seo-rendered-metadata.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/GSAP_INTEGRATION.md` and this changelog. Verify source preservation and changed-line safety before committing; add regression assertions for the visible brand name, single-line CTA, mobile result ordering, all eight figures, period data and static fallback. The full revised CI, rendered accessibility/Hallmark, manual contrast and performance review remain pending. Daily data, subscriber attribution, interactive simulations and permission review are outstanding. No Shopify theme change, merge, production release or design-system version change.

## 2026-12-11 — Approved Black Friday design mock-up implementation (PR #129 candidate)

- Target: JRV portfolio feature branch, parent `2d88b31`. Apply the approved visual concept to both existing placements without removing content. Introduce a compact image-led header, lead result and five comparison metrics in an editorial scoreboard, numbered chapter navigation and semantic sections, framed figures, a device illustration and connected subscriber/pricing diagrams. Keep all previous paragraphs, numbers, data arrays, six figures, replay controls, links, evidence boundaries and canonical palette. Shorten the end-of-story service link to avoid a 320px wrap. The standalone article no longer uses a single enclosing section as its hero. The small local WebP is cropped from the generated design concept, not client photography; image dimensions are explicit, homepage loading is lazy, and artwork is clearly labelled. Add static SVG connectors with scoped GSAP transform enhancement and cleanup. No new packages, external image request, private merchant source, live forms, tracking or Shopify changes.
- Files: `app/components/CampaignCaseStudy.tsx`, `app/components/CampaignMotion.tsx`, `app/projects/black-friday-case-study/page.tsx`, `app/cinematic-home.css`, `public/portfolio/campaign-hero-concept.webp`, `tests/cinematic-home.test.mjs`, `tests/gsap-integration.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-hero-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/GSAP_INTEGRATION.md` and this changelog.
- Validation: previous exact-head Portfolio checks [48742564287](https://github.com/bonvallite/developer-portfolio/actions/runs/48742564287) passed validate and browser QA; candidate accessibility/cross-browser audit [48742564282](https://github.com/bonvallite/developer-portfolio/actions/runs/48742564282) passed. Hallmark [48742564320](https://github.com/bonvallite/developer-portfolio/actions/runs/48742564320), artefact 16500240135: static 500 FAIL / 447 REFLEX / 24 WARN; homepage 2 FAIL / 10 REFLEX / 4 WARN; standalone 3 FAIL / 3 REFLEX / 1 WARN. Correct the whole-story hero structure and long link; the other density/legacy findings remain unwaived. Source preservation and changed-line safety checks performed before commit; local WebP Git object hash verified against the generated crop. Added source and rendered image, chapter, connector and reduced-motion assertions. Exact revised CI, Hallmark, preview review and client permission review pending. No merge or production release.

## 2026-12-11 — Complete Black Friday commercial case study page and homepage section (PR #129 candidate)

- Target: JRV portfolio branch `feature/black-friday-performance-story`, parent `edbe41b`. Owner requested a consolidated page and section without removing earlier work. Extract the complete existing campaign story and data to a single server component, preserving all metrics, text, diagrams, historical windows, qualifiers and replay controls. Reorder into five native chapters covering launch strategy, curated templates, acquisition and pricing, commercial results and methodology, with the headline and comparison strip first. Preserve the existing homepage anchor, four engineering flagships, gallery and service link; add direct links to the dedicated `/projects/black-friday-case-study` route and reciprocal portfolio navigation. Keep the previous confidentiality boundaries, including private offer terms, and note that owner-reported historical implementation is not an independently verified configuration export.
- Files: `app/page.tsx`, `app/components/CampaignCaseStudy.tsx`, `app/components/CampaignMotion.tsx` (comment only), `app/cinematic-home.css`, `app/projects/black-friday-case-study/page.tsx`, `app/ecommerce-management/page.tsx`, `app/sitemap.ts`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-integration.test.mjs`, `tests/gsap-hero-browser-qa.mjs`, `tests/seo-rendered-metadata.mjs`, `tests/live-production-audit.mjs`, `scripts/check-seo-publication.mjs`, `.github/workflows/portfolio-ci.yml`, `.github/workflows/hallmark-candidate-audit.yml`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/GSAP_INTEGRATION.md` and this changelog. Reuse the shared palette, stylesheet, responsive grids and motion owner. No new dependency, Shopify theme edit, live form, tracking, or private source. New self-canonical route is indexable in production only; previews are noindex and excluded from the preview sitemap.
- Validation: pre-commit source preservation checks compare the original data, six exact figure bodies, headings, all reporting values and core copy against the shared component. Add source, rendered SEO, candidate-only accessibility, responsive browser, static/no-JavaScript and route-specific motion checks; Hallmark now renders both homepage and dedicated page for this candidate. Exact-head build, full CI, accessibility and rendered design review remain pending. Client publication permission remains unverified. No merge or production release.

## 2026-12-11 — Subscriber acquisition and code-free catalogue rollout (PR #129 candidate)

- Target: public JRV portfolio feature branch after `96bfbfc`. Add the owner-described subscriber early-access incentive, optional full-page email sign-up, landing-page redirect and dismissal route via homepage hero/CTA, and code-free public pricing coordinated with Shopify Markets, prepared catalogues, theme and Rollouts. Distinguish marketing opt-in from rollout eligibility and catalogue status scheduling from price edits. See [Shopify Rollouts](https://help.shopify.com/en/manual/markets/rollouts), [catalogue scheduling](https://help.shopify.com/en/manual/markets/customizations/catalogs) and [rollout audience](https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout). No claim of measured subscriber lift, verified rollout configuration or exclusive campaign causation. Exact private offer amount, codes, artwork and merchant identifiers are excluded.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `app/components/CampaignMotion.tsx` (documentation only), `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-hero-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/GSAP_INTEGRATION.md` and this changelog. Add two independent static figures with existing GSAP replay and responsive lists. Preserve all metrics, prior diagrams, consent, canonical colours and links. No new dependencies, live registration, discount logic or Shopify theme edits.
- Validation: targeted source assertions and changed-line safety checks on candidate preparation; additional responsive/replay/reduced-motion and no-JavaScript checks added. Exact-head build, CI and Hallmark review pending. The previous candidate validate and candidate accessibility/cross-browser checks passed; the full browser job was still running at review. Existing route-wide Hallmark findings remain unwaived. Client publication permission remains unverified. No merge or production release.

## 2026-12-11 — Curated campaign template launch engineering (PR #129 candidate)

- Target: public JRV portfolio feature branch, extending candidate `6f8baa9`. No Shopify theme files or merchant store changes. Owner-supplied hero section and inline documentation support an anonymised explanation of the curated collection template, reusable Liquid hero, merchant-editable artwork and phase blocks, responsive design and fallback image delivery. Document the configured three public-campaign hero states in Brisbane time, with a default outside the windows. The diagram is explanatory only: the underlying nested block implementation and its runtime behaviour are not independently verified. Do not publish client code, artwork, exact offer, theme IDs, admin links or private configuration.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `app/components/CampaignMotion.tsx` (documentation only), `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-hero-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/GSAP_INTEGRATION.md` and this changelog. Add a compact engineering explanation and independently replayable phase diagram using the existing scoped motion, static semantic lists, 44px controls and JRV tokens. Retain existing chart values, journey, links, consent and project map. No new dependencies or theme modification.
- Previous exact candidate passed [Portfolio checks 48739721238](https://github.com/bonvallite/developer-portfolio/actions/runs/48739721238) and [accessibility/cross-browser audit 48739721435](https://github.com/bonvallite/developer-portfolio/actions/runs/48739721435). [Hallmark 48739721180](https://github.com/bonvallite/developer-portfolio/actions/runs/48739721180) reported 501 static FAIL / 448 REFLEX / 24 WARN and 2 rendered FAIL / 9 REFLEX / 4 WARN, matching the previous campaign baseline totals. No waiver of residual findings. Targeted source assertions and changed-line safety checks passed before committing the new changes; browser regression checks are extended for phase counts, replay, reduced motion and static fallback. Exact new CI, rendered review and client permission review pending. No merge or production release.

## 2026-12-11 — Expanded Black Friday story rendered refinement (PR #129 candidate)

- Evidence: candidate `055b1c1` validate job passed [Portfolio checks 48739052359](https://github.com/bonvallite/developer-portfolio/actions/runs/48739052359), including 276 Node tests, 16 Python tests, 383-file publication safety scan, 28-route SEO checks, TypeScript and build. Responsive homepage and GSAP homepage browser steps passed; full browser job still running at review. Candidate accessibility returned zero axe violations across 18 samples, and all three live-production browser jobs passed [48739052220](https://github.com/bonvallite/developer-portfolio/actions/runs/48739052220). Reviewed actual 1440px desktop and 375px mobile Hallmark captures and JSON in artifact 16497163725, [48739052364](https://github.com/bonvallite/developer-portfolio/actions/runs/48739052364): static 502 FAIL / 448 REFLEX / 25 WARN; rendered 2 FAIL / 10 REFLEX / 4 WARN. The two rendered FAIL concern the existing hero. Three local diagnostics are the new prose dash FAIL, numeric caption-selector WARN and long source-note measure REFLEX.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `tests/cinematic-home.test.mjs`, `docs/JRV_DESIGN_SYSTEM.md` and this changelog. Use words for date ranges, cap the methodology note at 60ch and give display captions tabular figures. Add regression assertions and update inline documentation. Preserve all data values, denominators, charts, GSAP behaviour, 44px controls and existing homepage sections. No Shopify theme changes, new package or production release.
- Validation: targeted source assertions for the scoped corrections and preserved evidence passed before committing. Exact revised CI and rendered diagnostics remain pending; prior route-wide findings are not waived. Independent client publication permission remains unverified.

## 2026-12-11 — Expanded Black Friday performance story (candidate)

- Target: public JRV portfolio, feature branch from published PR #128 merge `e932142`; no Shopify theme ID or changes to the merchant store. Replace the small commercial section with an editorial sales-growth lead, comparative metrics for sales, conversion, average order value and orders, two labelled charts, short analysis and an animated launch journey. Use relative figures from anonymised monthly reporting and comparable Shopify Analytics periods; sales index uses October = 100, contribution denominators differ, and the monthly outcome is store-wide rather than campaign attribution. Withhold absolute financial values, client identity and the private report; independent publication-permission review remains outstanding.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `app/components/CampaignMotion.tsx`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/gsap-hero-browser-qa.mjs`, `tests/gsap-integration.test.mjs`, `docs/GSAP_INTEGRATION.md`, `docs/JRV_DESIGN_SYSTEM.md`, `.github/workflows/hallmark-candidate-audit.yml` and this changelog. Preserve the anchor, existing engineering flagships, service links, consent and root tokens. Reuse GSAP 3.15.1 and React hook 2.1.2 for scoped, one-time per-figure motion plus replay. Static values and marks render on the server; reduced motion, observer/listener disposal and context reversion are explicit. No new package, route, tracking, asset or raw data upload. Update inline documentation.
- Validation: 23 targeted source checks and all 15 changed-line safety rules passed on the initial tree. The final preparation also checks direct-child figure captions, reserves the replay column and tightens the store-wide result wording. Regression assertions cover relative-only evidence, data bases, preserved links/anchor, static markup, motion cleanup and audit scope. Added responsive regression, replay, runtime reduced-motion and no-JavaScript checks; exact-head unit/TypeScript/build/CI, rendered screenshots and Hallmark review are pending. No merge or production publication of this candidate.

## 2026-12-11 — Commercial case study Hallmark refinement (PR #128 candidate)

- Evidence: exact head `86b1ef2` passed the validate job of [Portfolio checks 48704582762](https://github.com/bonvallite/developer-portfolio/actions/runs/48704582762): 275 Node tests, 16 Python tests, 382-file publication scan, 28-route SEO source checks, TypeScript, build and rendered metadata. Full case-study browser job still in progress when reviewed. Candidate accessibility and the separate live Chromium, Firefox and WebKit production checks passed in [48704582836](https://github.com/bonvallite/developer-portfolio/actions/runs/48704582836). Vercel preview ready. Reviewed Hallmark JSON and the 1440px and 375px captures from artifact 16482907225, [run 48704582817](https://github.com/bonvallite/developer-portfolio/actions/runs/48704582817): static 501 FAIL / 449 REFLEX / 24 WARN; rendered 2 FAIL / 10 REFLEX / 4 WARN. Both rendered FAIL concern the unchanged homepage hero. New-section findings are a 320px link-wrap REFLEX and an 18px heading-margin REFLEX; remaining findings outside this section are not waived.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md` and this changelog. Shorten the service link and align the heading margin to 16px. Preserve content, link destination, 44px target, focus, wrapping fallback, root palette and privacy boundaries. Update inline comments and add source and browser text-range line-count regression checks.
- Validation: targeted pre-commit assertions verified the scoped copy, CSS, source and browser test changes and preserved the original outcome qualification. Exact revised CI, rendered Hallmark, responsive browser QA and publication permission remain pending. Portfolio-only change; no Shopify theme ID or production release.

## 2026-12-11 — Focused Black Friday commercial case study (candidate)

- Target: JRV portfolio, feature branch from main `b9a71da`; no Shopify theme ID. Add an editorial section after the four engineering flagships, outlining a single-range Black Friday strategy, early access, public launch, merchandising and follow-up. Record monthly sales is a store-wide historical outcome, not campaign attribution or an exclusive contribution claim. Client identity, figures, records and proprietary source are withheld. No production merge or deployment.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `app/ecommerce-management/page.tsx`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `.github/workflows/hallmark-candidate-audit.yml` and this changelog. Reuse responsive grid and tokens, native list, focus, 44px link and reciprocal service evidence. Update inline documentation and include branch in the existing pinned Hallmark workflow. No new dependency, route, tracking, motion, image or root token. Keep four flagship stories.
- Validation: 17 pre-commit targeted source assertions passed for unique placement, heading, strategy, qualified outcome, confidentiality, links, touch/focus, unchanged project map, additive styles and audit configuration. Regression and browser checks added. Full repository safety scan, build, TypeScript, CI, rendered Hallmark, desktop/mobile review and publication permission remain pending. No independent specialist-agent execution claimed.

## 2026-12-11 — Local delivery routing diagram final copy refinement (PR #127 candidate)

- Exact preceding head `b8f13695c5eaf72452a79c373326dbccdc489745` passed [Portfolio checks 48678657783](https://github.com/bonvallite/developer-portfolio/actions/runs/48678657783), both validate and case-study-browser-qa jobs. CartonCloud browser tests passed at 1440px, 768px and 390px, including 320px control fit, computed select contrast, keyboard focus, scenario boundaries and reduced-motion cleanup. Candidate accessibility and Chromium, Firefox and WebKit live production audits all passed in [48678657729](https://github.com/bonvallite/developer-portfolio/actions/runs/48678657729); the prior WebKit homepage exception did not recur, but its underlying cause is not established.
- Inspected the report and exact-head 1440px screenshot from Hallmark artifact 16471995290, [run 48678657858](https://github.com/bonvallite/developer-portfolio/actions/runs/48678657858). Rendered failures reduced from 4 to 1; native-select boundary and two wrapping failures no longer appear. The remaining gate 58 flags 210 words in the routing-diagram viewport at y=6350. Static 619 FAIL / 359 REFLEX / 23 WARN; rendered 1 FAIL / 9 REFLEX / 4 WARN. Existing route-wide diagnostics remain; do not claim a Hallmark pass.
- Files: `app/cartoncloud-integration/LocalDeliveryArchitecture.tsx`, `CARTONCLOUD_INTEGRATION.md`, `docs/JRV_DESIGN_SYSTEM.md`, and this changelog. Distil 14 routing captions from 218 to 121 words (97 removed). Preserve the two alternative branches, all seven fictional walkthroughs, server-rendered semantics, data targets, staff milestone verification, address-change review, and unverified email outcome. No styling, motion controller, dependencies, published palette or production changes. Updated inline comment and documentation.
- Validation: 10/10 targeted exact-source readback checks passed; original milestone array and data-stage count preserved during the edit. New exact-head CI and Hallmark render remain pending. No Shopify theme ID applicable; portfolio-only draft PR, no production merge or release. No waiver or new merchant outcome claim.

## 2026-12-11 — PR #127 rendered QA corrections (candidate)

- Reviewed exact-head `4a524430ca49b7b16f8b393452acabbf0baf3505` results. Portfolio validation run [48677494523](https://github.com/bonvallite/developer-portfolio/actions/runs/48677494523) passed 274 Node and 16 Python tests, publication safety, SEO, build and rendered metadata. Existing GSAP hero and project-diagram browser suites passed; CartonCloud browser job 149620083958 stopped at a programmatic-focus assertion after pointer activity (line 86). The full interactive local walkthrough was therefore not exercised in that run. Candidate accessibility job 149619439687 passed. Live production Chromium and Firefox passed; WebKit run 48677494511 had two runtime exceptions during 390px **existing production homepage** interaction. All 18 WebKit route/width samples and HTTP checks passed, with zero reported axe violations. Exception messages were not present in the log; do not attribute the production failure to the unmerged feature.
- Reviewed the actual Hallmark JSON and screenshot artifact 16468953914 from run [48677494496](https://github.com/bonvallite/developer-portfolio/actions/runs/48677494496): static 621 FAIL / 370 REFLEX / 23 WARN; rendered 4 FAIL / 11 REFLEX / 4 WARN. Rendered local findings: 2.51:1 native-select boundaries, two controls wrapping at 320px, and 250-word density around techniques/evidence. Two static lane eyebrow failures also identified. Existing shared CSS and other route findings remain; no waiver or suppressed check.
- Files: `app/cartoncloud-integration/LocalDeliveryMotion.tsx`, `LocalDeliveryArchitecture.tsx`, `page.tsx`, `cartoncloud-showcase.css`, `tests/cartoncloud-event-studio-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/GSAP_INTEGRATION.md`, `CARTONCLOUD_INTEGRATION.md`, this changelog. Fix targeted UI issues with muted-token select borders, shorter controls and chapter link, compact mobile spacing, branch captions after headings, concise single-column technique rows and capped evidence. Retain all factual limitations, seven fictional scenarios, existing GSAP pins, colour tokens and production evidence. Test genuine Shift+Tab/Tab focus, not programmatic focus alone; retain keyboard activation and add computed contrast, 320px clipping and reduced-motion transform-cleanup assertions.
- Validation of revised source: 14 targeted saved-source assertions passed. New exact-head full CI, Hallmark render, and interaction results are pending. This is a portfolio change only; no Shopify theme ID, production merge/deployment or store changes. Do not claim strict Hallmark compliance or resolved production WebKit exceptions.

## 2026-12-11 — Local delivery GSAP walkthroughs (PR #127 candidate)

- Target: existing feature branch and draft PR #127. No Shopify theme ID applicable. Enhance both server-rendered architecture figures with explicit routing and staff-milestone walkthroughs; animated stage markers and static selected-state outlines follow React-owned steps. Seven fictional scenarios: local, carrier, unverifiable address; dispatch, confirmed delivery, invalid/conflicting request, exhausted retries. Failure paths stop before any unestablished success, and email receipt remains independent. Controls: select, Play/Pause, Previous, Next and Reset. No real order or notification changes.
- Files: `app/cartoncloud-integration/LocalDeliveryMotion.tsx` (new), `LocalDeliveryArchitecture.tsx`, `cartoncloud-showcase.css` and `page.tsx` in the same route; `tests/cartoncloud-story.test.mjs`, `tests/cartoncloud-event-studio-browser-qa.mjs`, `tests/portfolio-palette.test.mjs`, `.github/workflows/hallmark-candidate-audit.yml`, `CARTONCLOUD_INTEGRATION.md`, `docs/GSAP_INTEGRATION.md`, `docs/JRV_DESIGN_SYSTEM.md`, this changelog. Inline documentation updated. Keep GSAP 3.15.1 and official React hook 2.1.2 pins, no new dependency or plugin. Scoped useGSAP/matchMedia cleanup, bounded timeout, native control semantics, 44px targets, canonical tokens, static SSR, no scroll interception or automatic entrance playback. Reduced motion preserves manual controls and cancels playing on change. Hallmark includes the new controller without waived findings. Apply Apple Design's restrained, interruptible feedback principles, Impeccable craft floor, Modern Web Guidance accessibility and dependency-minimal engineering.
- Validation: 20 targeted saved-source/readback assertions passed, including matching all 20 distinct referenced trace targets to diagram markup, motion cleanup, safe scenarios, palette, dependency pins and restored documentation contracts. Added full-source regression and real Chrome scenario/preference tests; exact-head CI and rendered QA pending. Previous candidate run 48676557767 failed two stale release-documentation assertions (GSAP status wording and v1.15 palette header); preserve accurate published history and verify v1.16 instead. Prior Hallmark run 48676557863: static 621 FAIL / 368 REFLEX / 23 WARN, rendered 1 FAIL / 11 REFLEX / 4 WARN. Those are prior route-wide diagnostics, not waived or claimed resolved. No independent smoothness measurement or new performance claim.
- Release/recovery: draft only, published v1.16 baseline unchanged; no merge, promotion, production config, customer data, private code or theme changes. Full build, browser, exact-head Hallmark and owner release approval remain required.

## 2026-12-11 — Local delivery engineering case study (draft candidate)

- Target: `feature/local-delivery-engineering-case-study`, based on published portfolio main. No Shopify theme ID applicable; portfolio-only change. Explain Shopify's native local-delivery editing restriction and post-checkout gifts, alternatives, and decision to retain standard shipping while separating physical fulfilment. Describe signed webhooks, delayed queues, fresh validation, local/carrier paths, staff-requested milestones, API writes, retries, dead-letter review and notification acceptance limits. Read-only classification evidence is not proof of complete live delivery, email receipt or measured commercial outcomes.
- Files: `app/cartoncloud-integration/page.tsx`, `LocalDeliveryArchitecture.tsx` and `cartoncloud-showcase.css` in the same route; `CARTONCLOUD_INTEGRATION.md`, `docs/JRV_DESIGN_SYSTEM.md`, `tests/cartoncloud-story.test.mjs`, `tests/cartoncloud-event-studio-browser-qa.mjs`, `.github/workflows/hallmark-candidate-audit.yml`, and this changelog. Add semantic static diagrams, local/carrier lanes, ordered milestone flow, fault recovery, technical explanations, direct chapter link and editorial hierarchy; retain original event studio, canonical SEO, consent and separate flagship engineering route. No new libraries, colour tokens or motion. Updated inline documentation and living design history.
- Guidance: Hallmark upstream and existing pinned checker, Apple Design web adaptation, Impeccable polish and craft floor, Modern Web Guidance accessibility and dependency-minimal engineering. Hallmark workflow retains the original homepage audit and adds this candidate route; no waiver or suppressed failures. Scope is the new chapter, not a whole-site redesign.
- Validation performed: 22 remote-source assertions passed against saved content (required narrative, evidence boundary, route preservation, semantic lists, static component, private-identifier exclusions, token and responsive rules). Eight calculated palette text/surface combinations pass 4.5:1 (minimum 7.81:1). Source and browser regression coverage added. Full repository safety scan, Node/Python suite, TypeScript, build, rendered browser tests, pinned Hallmark diagnostics and manual preview review remain pending. Do not infer a strict Hallmark or accessibility pass from token calculations.
- Release/recovery: draft review only. No production merge, promotion, store changes or private source copied. Prior published v1.16 remains the recovery baseline; confirm current production before release.

## 2026-12-05 — PR #125 Hallmark refinement published (v1.16)

- Owner explicitly authorised the documented residual Hallmark findings and production release on 5 December 2026. PR #125 merged into main as `f33ac3793d99404cfd6a5a4dd6e73ee7d3cd625b` (10 commits, 35 files; no content difference from approved candidate). Vercel Git integration published `dpl_3gLqUdXVvn58V5e74ujWBYJUWurz`, READY, exact merge SHA, both www.jrvallite.com and jrvallite.com assigned. Previous production reference `dpl_CJT6b3LZTV1yhaxgYfkBCWZGDsQR` / `e9f0dddf83c778a722a9d2b2031d99a34e973dac`; rollback availability not tested.
- Approved candidate `a6245ffffbbee021c0fa0b7de8bb83f938961c65` passed portfolio CI 47424039212 (272 Node and 16 Python tests; full interaction suite), browser/candidate accessibility 47424038941 (18 candidate samples, zero axe violations), theme engineering 47424039308 and paired Lighthouse 47424039636. The latter collected 36 local samples, with all six route/device medians scoring 100 for performance, accessibility, best practices and SEO; all measured median CLS values were 0. Homepage desktop/mobile LCP changed from 299.325/1076.471ms to 295.062/1065.752ms; mobile TBT increased from 66 to 73ms, below the 200ms advisory target. These are local synthetic results, not live CDN or field measurements.
- Hallmark run [47424038886](https://github.com/bonvallite/developer-portfolio/actions/runs/47424038886) remains failed as designed: source 501 FAIL/448 REFLEX/24 WARN; rendered 2 FAIL/9 REFLEX/4 WARN (down from 11/22/4). Owner accepts remaining density and source findings for this release only. No waiver, checker bypass, strict Hallmark pass or consent suppression. Preserve ten canonical brand tokens, real local project interactions, fictional-data boundaries and contact/SEO/privacy protections.
- Post-merge source validation [47426119802](https://github.com/bonvallite/developer-portfolio/actions/runs/47426119802) passed (browser job skipped on main as configured). After confirming the live alias, fast-forwarded the existing audit branch to `2a41cb78b1afa216a3d6de7074511b4de80252e0`, including only an audit-trigger comment relative to the release. [Live browser run 47426585886](https://github.com/bonvallite/developer-portfolio/actions/runs/47426585886) passed Chromium, Firefox and WebKit: 54 rendered samples at 320/390/1366px across six routes, six interaction sequences and 30 HTTP checks; each engine reported 18/2/10 with zero failures or axe violations, and no sampled overflow, runtime exceptions or optional tracking attempts. Vercel deployment-specific error/fatal grouped query (30 minutes) returned no matching records; no drains configured. Direct HTTP access from the assistant environment failed DNS; HTTP evidence is from CI, not a direct fetch. [Live Lighthouse run 47426585636](https://github.com/bonvallite/developer-portfolio/actions/runs/47426585636) completed both device jobs, collecting 36 live synthetic samples (six public routes, three runs per route/device). The assertion steps processed all 18 samples per device without assertion warnings: every route/device median met performance >=95, accessibility/best practices/SEO 100, LCP <=2500ms, CLS <=0.1 and TBT <=200ms. Raw reports: desktop artefact 15890109828, mobile artefact 15891886247. These are threshold results from the live audit logs, not independently extracted exact live medians or field Core Web Vitals. The documentation-only follow-up commits can trigger equivalent production builds; the actual live audit ran against the application released by merge f33ac37. Pinned audit action Node 20 deprecation and isolated tool dependency warnings were present, not application runtime errors.
- Documentation-only release record: CHANGELOG.md, docs/JRV_DESIGN_SYSTEM.md, docs/PRODUCTION_AUDIT.md and docs/GSAP_INTEGRATION.md. No application code, palette, dependencies or runtime configuration change. The Git integration may create a new equivalent production build for this documentation commit; distinguish it from the audited merge deployment.

## 2026-12-05 — Hallmark Phase 7.4 reaudit and paired performance comparison

- Verified draft PR #125 head `5480313013121d4c4d700bf521bc97b69b8627df`, preview `dpl_6nfoLtH6NsULMHju7fTRT9HfWgLW` READY; production unchanged at `e9f0dddf83c778a722a9d2b2031d99a34e973dac`, both domains assigned. [Hallmark run 47375730000](https://github.com/bonvallite/developer-portfolio/actions/runs/47375730000), [artefact 15861466699](https://github.com/bonvallite/developer-portfolio/actions/runs/47375730000/artifacts/15861466699): rendered 11 -> 2 mandatory (81.8% reduction), 22 -> 9 reflex, 4 warnings unchanged; source 509 -> 501 mandatory. Two remaining rendered failures are density gate 58; preserve first-visit consent, factual experience, audience choices and functioning project studio rather than hide or move them to satisfy a heuristic. No strict pass or waiver. 474 colour-rule findings remain, largely legacy globals. Reviewed exact JSON and 1440px screenshot; portfolio validate passed, full interaction suite running when checked.
- Files: `.github/workflows/hallmark-performance-comparison.yml`, `scripts/compare-hallmark-performance.mjs`, `docs/PRODUCTION_AUDIT.md`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Add read-only PR-only comparison of the verified production source versus exact candidate. Same runner/device, shared dependency lock and pinned LHCI, three samples for each of three routes and both revisions, 36 total. Fail on missing/invalid reports; retain raw reports, medians and deltas as advisory evidence. No app or palette edits, production credentials, live deployment, or analytics opt-in.
- Validation: inspected existing baseline audit workflow, configuration, local performance script, matching package manifests and verified production alias. Comparison workflow execution and actual measurements pending. Local paired results are not live Vercel CDN timings or field Core Web Vitals. Full release QA and explicit owner approval remain required.

## 2026-12-05 — Hallmark Phase 7.3 rendered layout and contact corrections

- Target: draft PR #125, parent `316379fc3d602d742fd6e204f56b5d247954dc51`. [Official audit 47354786852](https://github.com/bonvallite/developer-portfolio/actions/runs/47354786852) ran both tiers: source 509 FAIL, 451 REFLEX, 25 WARN; rendered 11 FAIL, 22 REFLEX, 4 WARN. [Artefact 15852396248](https://github.com/bonvallite/developer-portfolio/actions/runs/47354786852/artifacts/15852396248) retained JSON and eight-width screenshots. Portfolio 47354786423, theme engineering 47354786430 and browser audit 47354786431 passed; prior candidate preview `dpl_51DpzM5D8CNhN97WGMGnVkYjHnPL` READY.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `tests/homepage-browser-qa.mjs`, `tests/cinematic-home.test.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Address observed header horizontal overflow (1049/1024 and 1304/1280), initial CTA fold (818px at 1280x800), oversized 1920px hero, 2.14:1 textarea edge and four wrapping control labels. Use earlier native disclosure, content-driven compact hero, shorter copy/links, wrap-aware work/footer layout, earlier stacked contact and stronger field border. Keep H1 scale, native skip, audience routes, live local studio, email intents, all projects/technical details and consent. No root palette, runtime dependency or tracking change.
- Validation: inspected actual diagnostic JSON and screenshots; reviewed [Modern Web Guidance CSS](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/css/css.md). Exact-base source checks, added 1024/1280/1920 fresh-visit geometry tests, control-label and computed field-contrast assertions. This is a proposed remediation, not a confirmed pass until exact-head CI. No global overflow masking or consent suppression. Density, legacy global CSS token findings and remaining Hallmark reflexes require further review; performance comparison pending. No merge or production deployment authorised.

## 2026-12-04 — Hallmark Phase 7.2 homepage finish and reproducible audit

- Target: draft PR #125, parent `dd4df5b3ea4a1206d33a4c22de9a4e09d1ba7021`. [Portfolio CI 47332488039](https://github.com/bonvallite/developer-portfolio/actions/runs/47332488039), [candidate/live browser audit 47332488152](https://github.com/bonvallite/developer-portfolio/actions/runs/47332488152) and [theme engineering 47332488162](https://github.com/bonvallite/developer-portfolio/actions/runs/47332488162) all passed, including corrected keyboard chapter navigation. Prior preview `dpl_5ZhrC4XoefWVqyHoCcfaib8gTynf` READY.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `app/components/CommerceWorkbench.tsx`, `app/components/commerce-workbench.css`, `app/components/HomeJourney.tsx`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`, `.github/workflows/hallmark-candidate-audit.yml`. Remove decorative studio and approach window chrome, fake workflow progress and capability dots. Use sentence-case labels and plain metadata; retain visible fictional-data boundaries, all four project modes, all four approach stages, existing project links, semantic state, privacy and calculation logic. Consolidate workbench supporting colours into canonical roles and small scoped chart/state palette; preserve ten global tokens. Remove width/height transitions. Update native accessible-name assertions and local colour contract; no new app dependency.
- Validation: exact-base source review, [Modern Web Guidance CSS](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/css/css.md), [Hallmark v2.0 pinned upstream](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark). Local DNS prevents direct download. Add separate read-only PR-only audit workflow using pinned upstream checker and isolated Puppeteer, no deployment credentials or optional tracking opt-in. Retain static/render JSON and screenshots; nonzero checker exits or missing render cannot pass. Actual audit results, complete candidate CI, screenshot and comparable performance review pending. No merge or production release authorised.

## 2026-12-04 — Hallmark Phase 7 candidate QA and native navigation test correction

- Target: draft PR #125, parent `db5f707e20168cc144789f3cf682b0c3ac83466d`. Vercel preview `dpl_8C8VnnzV22ZHJcBaw6bvd5gp6ofg` READY. Production remains `e9f0dddf83c778a722a9d2b2031d99a34e973dac` at `dpl_CJT6b3LZTV1yhaxgYfkBCWZGDsQR`, confirmed independently.
- Evidence: [portfolio run 47331376654](https://github.com/bonvallite/developer-portfolio/actions/runs/47331376654) validate job passed 270 Node and 16 Python tests, publication safety, SEO, TypeScript, build and rendered metadata; homepage, GSAP and individual logistics module browser checks passed. Browser job failed at the immediate native hash assertion in the whole logistics chapter test at 768px; later checks skipped. [Candidate accessibility/live browser run 47331376515](https://github.com/bonvallite/developer-portfolio/actions/runs/47331376515) passed 18 loopback samples (six routes, 320/390/1366px), zero axe violations, overflow, runtime exceptions or optional tracking attempts; live Chromium/Firefox/WebKit jobs passed separately. [Theme engineering run 47331376383](https://github.com/bonvallite/developer-portfolio/actions/runs/47331376383) passed. Inspected retained CI screenshots from [artefact 15839779029](https://github.com/bonvallite/developer-portfolio/actions/runs/47331376654/artifacts/15839779029): homepage desktop/mobile, desktop service and tablet chapter navigation.
- Files: `tests/logistics-whole-page-browser-qa.mjs`, `docs/LOGISTICS_LIFECYCLE_STUDIO.md`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Verify focus before pressing Enter on the existing native chapter link, await the real URL fragment, require the recovery heading to be in view, and retain recovery, viewport and network assertions. Suspected asynchronous navigation timing issue; the correction is not validated until CI passes. No application code, design token or runtime dependency changes.
- Hallmark review: manual comparison with [upstream v2.0 floor](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/SKILL.md) and [gates](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/references/gates.md). Residual tracked capitals, studio chrome/status dots, middle-dot metadata and literal supporting shades remain; do not claim strict compliance. Actual sloplint and fresh candidate performance comparison not completed. No production release authorised. Exact-head CI and owner approval remain required.

## 2026-12-04 — Hallmark Phase 6 purposeful GSAP motion and playback safety

- Target: draft PR #125, parent `d6a16c76afd7bbdfa55b4be294f6b4fae548b610`. Phase 5 preview `dpl_3kJGawLEcefDJfHPuRmkVv3aD9xs` READY; [portfolio run 47330867627](https://github.com/bonvallite/developer-portfolio/actions/runs/47330867627) failed the hiring source assertion for a deliberately removed overline. Correct the assertion to verify the semantic heading and retained hiring CTA, not weaken the existing privacy/route checks. No production release authorised.
- Files: `app/components/GsapHeroMotion.tsx`, `app/components/useDiagramStageMotion.ts`, `app/shipping-integration/ShippingFlowMotion.tsx`, `app/projects/commerce-integration-engineering/SystemsLab.tsx`, `app/cartoncloud-integration/IntegrationLab.tsx`, `app/cinematic-home.css`, `tests/gsap-integration.test.mjs`, `tests/gsap-diagrams.test.mjs`, `tests/gsap-hero-browser-qa.mjs`, `tests/gsap-diagrams-browser-qa.mjs`, `tests/hiring-enquiry.test.mjs`, `docs/GSAP_INTEGRATION.md`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Keep H1/skip target stationary; reduce lead entrance to 6px/0.32s; shorten selected-stage transforms, remove brightness filters, defer shipping timeline initial values and consume the once-only trigger when replayed. Stop both explicit event walkthroughs on runtime reduced-motion changes; pause on manual node inspection. Preserve React-owned business state, failure gates, manual controls, server-rendered text, native scroll, existing GSAP 3.15.1 and @gsap/react 2.1.2 pins. No new plugin or runtime dependency, no new global listener.
- Validation: inspected existing source, comments, dependency manifest (no tracked lockfile, documented repository policy), guides, tests, prior failure logs and [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/), [GSAP React](https://gsap.com/resources/React/), [fromTo](https://gsap.com/docs/v3/GSAP/gsap.fromTo()/) and [Modern Web Guidance CSS](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/css/css.md). Exact-base source edits checked; added source and browser assertions for runtime reduced-motion cancellation, static skip/H1 and cleanup. Exact-head CI, Vercel preview, rendered screenshot comparison and automated Hallmark lint pending. Bespoke lifecycle animations outside this scoped pass remain unchanged. No merge or production change.

## 2026-12-04 — Hallmark Phase 5 shared inner-page editorial alignment

- Target: draft PR #125, parent `38cac3ab0c16df7954424e781a830ba4d2980b9e`. Phase 4 preview `dpl_4BoeGmRfFaZ7ysu365in12my5xfH` READY; runs 47330219618 and 47330219740 in progress at check. No merge or production release authorised.
- Files: `app/components/ServicePage.tsx`, `app/components/cinematic-service.css`, `app/components/CaseStudyContext.tsx`, `app/globals.css`, `app/experience/page.tsx`, `app/shopify-flow/page.tsx`, `tests/portfolio-palette.test.mjs`, `tests/portfolio-palette-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Replace generic service hero art with a native three-step engineering process, open service summaries and contact choices, remove redundant section overlines, adopt shared tokens, and ensure 44px targets. Open shared case-study evidence summaries and simplify Experience/Flow headings. Preserve all route data, real workflow stages, links, metadata, schema, evidence limits, FAQ controls, separate email intents, consent, gallery, credentials and interactive labs. No root palette, dependencies or runtime changes.
- Validation: read shared templates/styles, comments, design rules, changelog, related tests and [Modern Web Guidance CSS architecture](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/css/css.md). Checked exact-base edits and preserved links/metadata; added native process and touch-target assertions. Exact-head CI, preview, screenshot review and automated Hallmark lint pending. Scope deliberately excludes bespoke lab internals, print résumé and light storefront.

## 2026-12-04 — Hallmark Phase 4 homepage CSS token and cascade consolidation

- Target: draft PR #125, `design/hallmark-homepage-editorial-20261204`, parent `40115999135a85580c55daa391a8bc4dc978ff30`. Phase 3 preview `dpl_DpFUXZhApnFBJHbZdKLLXT5yMirY` READY; Phase 3 portfolio and browser runs 47329768179/47329768371 still running at check.
- Files: `app/cinematic-home.css`, `app/components/commerce-workbench.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Eliminate 76 prior exact canonical HEX occurrences across the two stylesheets (token replacements and superseded rules); keep ten global tokens unchanged. Consolidate effective hero background, CTA and console rules, preserve documented hover colours using route aliases, remove unused aliases, and relocate effective responsive hero typography from workbench to homepage CSS. Keep non-identical semantic state colours, gradients and translucent tints unchanged. No markup, tracking, assets, dependencies, interaction logic or motion changes.
- Validation: read source, existing comments, guide, changelog, related source/browser/GSAP/palette tests and [Modern Web Guidance CSS architecture](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/css/css.md). Verified exact-base edits, zero remaining exact canonical colour literals in the two scoped stylesheets, removed obsolete aliases and duplicate declarations; updated source and rendered token/heading assertions. Full exact-head CI, Vercel preview, screenshot comparison and automated Hallmark lint pending. Production unchanged.

## 2026-12-04 — Hallmark Phase 3 open editorial project and service summaries

- Target: draft PR #125, `design/hallmark-homepage-editorial-20261204`, parent `453fbad55a1dc9e25d9d3ca044ba9967122b9ce1`. Phase 2 Vercel preview `dpl_GXLZR2Zb2xfPTBazMxwBey7WwGmg` READY; portfolio/browser runs 47329277911 and 47329277952 still running at check. Prior Phase 1 validated; no production release authorised.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `app/components/commerce-workbench.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/seo-rendered-metadata.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Replace duplicate static project illustrations and nested hover cards with open, responsive editorial articles; use descriptive project names, sentence-case categories, native description lists and plain technology text. Open the four service summaries, remove decorative numbers/icons and fixed heights. Keep all routes, CTA tracking keys, technical evidence/disclaimers, original interactive workbench, separate systems flagship, gallery, privacy and palette. Remove superseded style declarations; no new runtime dependencies or motion.
- Validation: inspected source, matching CSS overrides, source/rendered SEO and browser tests; consulted [Modern Web Guidance CSS architecture](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/css/css.md). Checked exact-base substitutions and preserved links; added assertions for article structure, evidence pairs, tracking markers, no duplicate previews, responsive columns, overflow and 44px minimum links. Exact-head CI, Vercel preview, manual screenshot review and automated Hallmark lint pending. No merge or production change.

## 2026-12-04 — Hallmark Phase 2 featured engineering storytelling candidate

- Target: draft PR #125, `design/hallmark-homepage-editorial-20261204`, following Phase 1 `739e2c4eee9cad83ee5c9af33e79ea71c358397c`. Prior candidate Vercel preview `dpl_2qSfGfhKzGeR1tvsy2uUFTt1KaNV` READY, [portfolio checks 47328143131](https://github.com/bonvallite/developer-portfolio/actions/runs/47328143131) and [browser audit 47328143190](https://github.com/bonvallite/developer-portfolio/actions/runs/47328143190) successful, including candidate accessibility.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Replace two matching nested lab panels with an ordered four-stage customer journey and a full-width three-role conceptual theme architecture figure. Preserve the feature CTAs and fictional boundaries, native list semantics, DOM reading order and all existing interactive projects. Use distinct responsive layouts, shared tokens, plain technology text, wrap-safe 44px minimum CTAs and forced-colours focus. Remove superseded preview styles; no new assets, dependencies, tracking, animation or root tokens.
- Validation: reviewed both linked lab sources, affected markup/CSS, tests, design guide, changelog and [Modern Web Guidance CSS architecture](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/css/css.md). Checked exact-base substitutions and added source/browser assertions for native lists, stage counts, preserved links, minimum targets, responsive grid and local overflow. Exact-head CI, Vercel preview, screenshot review, automated Hallmark lint and owner approval pending. No merge or production release authorised.

## 2026-12-04 — Hallmark-informed homepage editorial hierarchy candidate

- Target: `design/hallmark-homepage-editorial-20261204`, based on verified production source `e9f0dddf83c778a722a9d2b2031d99a34e973dac`; no production assignment or merge authorised.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Remove decorative status dot and redundant numbered section eyebrows, use descriptive sentence-case headings, shorten hero copy to one supporting paragraph, retain “Your next move” as the contact heading, and reuse existing Ember and foreground tokens for touched declarations. Purpose: improve editorial hierarchy, content scanability and action emphasis using a manual Hallmark review.
- Preserve established H1 and GSAP selectors, native skip target, all anchors, distinct client/hiring links, four-project workbench, eleven public storefronts, original lab and case-study links, existing contact composer, source-safety disclosures, consent, brand assets and root palette. Inline comments and living design rules updated. No new dependency or analytics change.
- Validation: checked source substitutions against exact base; added regression assertions for heading semantics, factual label, single hero paragraph and absence of decorative status dot. Exact-head CI, Vercel preview, desktop/mobile visual and cross-browser review, and automated Hallmark lint remain pending. Production unchanged.

## 2026-12-03 — PR #124 production release and completed post-deployment audit

- PR #124 merged as `e0c7c3e65b99f54979c5ba223fe68720471753ae`; Vercel `dpl_48v6GxztScb1JSuZ9gDxmCSm8tqB` READY, www and apex aliases verified. Exact candidate `246fffaccb86345ab0de7f823b1c35ed3c00c873` passed runs 47082034611 and 47082034671; main validation 47083299001 passed. Recovery reference: `dpl_2TKXJ5MF8Ekzdfhwbh72XDUdhayA` (rollback availability not tested).
- Post-deployment [Lighthouse run 47084255310](https://github.com/bonvallite/developer-portfolio/actions/runs/47084255310): both device jobs succeeded, 18 samples each, no assertion warnings. All six route/device medians met performance >=95, accessibility/best practices/SEO 100, LCP <=2500 ms, CLS <=0.1 and TBT <=200 ms. Reports retained as artefacts 15707694355 (desktop) and 15707458401 (mobile). Exact numeric medians beyond these assertion thresholds not independently extracted for this closure.
- [Browser run 47084255596](https://github.com/bonvallite/developer-portfolio/actions/runs/47084255596): Chromium, Firefox and WebKit each passed 18 rendered samples, two interaction sequences and ten HTTP checks. Across 54 samples at 320/390/1366px, zero axe violations, runtime exceptions, overflow or optional tracking attempts; six interaction sequences and 30 HTTP checks passed. Candidate-only job correctly skipped on this push. Browser artefacts 15707103192, 15707813645, 15708391074.
- Immediate production HTTP checks returned 200 on all ten endpoints, with valid canonicals, robots/sitemap and existing security headers; no production noindex header. Vercel deployment-specific 30-minute error/fatal query returned no matching groups; no drains configured. Both audits ran after alias assignment using the existing audit branch fast-forwarded to the release commit. Reports are synthetic, retained 14 days, not field INP, physical-device Safari or exhaustive WCAG conformance; no additional performance changes justified. Weekly schedules and manual dispatch remain configured.
- Documentation-only closure: `CHANGELOG.md`, `docs/PRODUCTION_AUDIT.md`, `docs/JRV_DESIGN_SYSTEM.md`. No application or configuration changes; prior audit evidence retained.

## 2026-12-03 — Native gallery and website link naming

- Draft PR #124; `app/experience/StorefrontShowcase.tsx`, `app/page.tsx`, `tests/homepage-browser-qa.mjs`, `tests/live-production-audit.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/PRODUCTION_AUDIT.md`, `CHANGELOG.md`.
- Run 47080955170 failed the homepage gate again; downloaded and extracted candidate report 15705104256. Replace custom accessible-name overrides with native text-derived names for the numbered gallery controls and external links, with a separate new-tab description. Scope test locators to gallery index buttons by visible store text. One Chromium live keyboard sequence failed an immediate state assertion; confirm interactive hydration with an actual selection and await state transitions. No visual change, no suppression or relaxation of accessibility rules.
- All five non-homepage routes remain axe-clean in candidate scans at three widths. Firefox and WebKit live jobs passed. New exact-head CI required before authorised production release; previous production remains live.

## 2026-12-03 — Correct remaining homepage accessible names

- Draft PR #124; files `app/experience/StorefrontShowcase.tsx`, `app/page.tsx`, `tests/homepage-browser-qa.mjs`, `tests/live-production-audit.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/PRODUCTION_AUDIT.md`, `CHANGELOG.md`.
- Evidence: run 47080096554 passed all three live browser jobs; candidate axe gate failed only on homepage label-in-name (17/13/13 affected nodes). Inspected candidate JSON artefact 15706227454; numbered gallery controls and external site links remained flagged despite aria-hidden numbers. Include visible numbers in accessible names, retain existing action/context and decorative icon exclusions. Adjust browser locators to accept old and new labels during production transition. No visual or palette change, no relaxation of axe severity gate.
- Candidate verified zero axe violations on five non-homepage routes at all three widths; two interaction sequences passed. Fresh exact-head regression and candidate gate pending. Production unchanged.

## 2026-12-03 — Cross-browser workflow YAML correction

- Draft PR #124, `.github/workflows/production-browser-audit.yml` and `CHANGELOG.md`: GitHub recorded workflow parsing failure in run 47079882637 before jobs started. Use a YAML block scalar for the quoted Playwright executable command, preserving the fixed tool path and selected engine. Re-read workflow and verify new run; production remains on the audit-only release. No application change.

## 2026-12-03 — Permanent audit activation and expanded validation candidate

- Owner authorised options A–F. Audit-only PR #123 merged as `839bf53a78387546eba91ca24f2743a36a1a2d43` after Lighthouse, live-browser and existing portfolio regression workflows passed. Weekly schedules and manual dispatch are now on main. No application source changes in PR #123. Production deployment initially queued, readiness to be checked separately.
- Target: draft PR #124, `fix/production-accessibility-audit-20261203`. Files: `.github/workflows/production-browser-audit.yml`, `tests/live-production-audit.mjs`, `docs/PRODUCTION_AUDIT.md`, `CHANGELOG.md`. Extend browser matrix to Chromium, Firefox and WebKit, retain engine-labelled artefacts, add a PR-only loopback candidate gate requiring no serious/critical axe violations, with production-only HTTP checks omitted. Existing consent interception and fixed origin preserved. Report axe failure summaries for triage. Reviewed official Playwright browser install and Chrome accessibility guidance; actual matrix and candidate run pending.

## 2026-12-03 — Production accessibility remediation candidate

- Target: `fix/production-accessibility-audit-20261203`, based on audit PR #123 candidate; production unchanged pending validation.
- Evidence: [Lighthouse run 47078623921](https://github.com/bonvallite/developer-portfolio/actions/runs/47078623921) passed 36 samples. All six routes on both devices scored median 100 performance, best practices and SEO; accessibility medians 96 B2B, 93 commerce engineering, 100 elsewhere. Mobile LCP 930–1126 ms, desktop 267–339 ms; median CLS 0 throughout; mobile TBT 47–81 ms and desktop 0 ms. No performance optimisation justified by these baseline targets. Synthetic evidence only.
- [Live browser run 47078623888](https://github.com/bonvallite/developer-portfolio/actions/runs/47078623888) passed 18 route/viewport samples, two interaction sequences and ten HTTP checks; zero runtime errors, overflow, unconsented tracking or critical axe findings. Twenty serious rule occurrences across repeated viewports: label-content-name-mismatch, color-contrast, aria-prohibited-attr, scrollable-region-focusable. Findings include homepage gallery and links, B2B month controls, analytics table and commerce engineering traces/code/notification/inbox panels.
- Files: `app/page.tsx`, `app/experience/StorefrontShowcase.tsx`, `app/experience/StorefrontPreview.tsx`, `app/b2b-modernisation/CinematicB2B.tsx`, `app/b2b-modernisation/b2b-showcase.css`, `app/analytics-lab/AnalyticsPipelineStudio.tsx`, `app/analytics-lab/analytics-studio.css`, `app/projects/commerce-integration-engineering/page.tsx`, `app/projects/commerce-integration-engineering/ApiPlayground.tsx`, `app/projects/commerce-integration-engineering/SecurityLab.tsx`, `app/projects/commerce-integration-engineering/CodeExplorer.tsx`, `app/projects/commerce-integration-engineering/SystemsLab.tsx`, `app/projects/commerce-integration-engineering/NotificationStudio.tsx`, `app/projects/commerce-integration-engineering/RecoveryLab.tsx`, `app/projects/commerce-integration-engineering/LifecycleTour.tsx`, `app/projects/commerce-integration-engineering/engineering-lab.css`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`. Align accessible names with visible labels, exclude decorative numbers, label trace groups, focus scrollable regions, darken light-preview labels, use canonical muted text for line numbers and canonical focus with forced-colours fallback. No root palette changes. Source substitutions reviewed against retrieved source and upstream Chrome accessibility guidance; exact candidate validation pending.

## 2026-12-03 — Live browser audit candidate

- Target: draft PR #123, `test/live-production-audit-20261203`. Files: `.github/workflows/production-browser-audit.yml`, `tests/live-production-audit.mjs`, `docs/PRODUCTION_AUDIT.md`, `CHANGELOG.md`.
- Add independent production Chromium/axe audit: 18 rendered route/viewport samples, two homepage interaction/consent sequences and ten HTTP checks. Intercept optional tracking and other external/non-read requests; no personal data, live submissions or analytics delivery. Capture JSON findings, log concise samples, fail on critical accessibility and interaction regressions. Keep noncritical axe findings visible for triage.
- Reviewed existing local browser tests and Chrome accessibility/axe API guidance; pinned Playwright 1.56.1 and axe-core 4.14.1. Workflow execution pending. No production code or settings modified; no merge authorised.

## 2026-12-03 — Live production Lighthouse baseline candidate

- Target: `test/live-production-audit-20261203`, public portfolio production URL; no application or Vercel setting changes.
- Files: `.github/workflows/production-audit.yml`, `lighthouserc.cjs`, `docs/PRODUCTION_AUDIT.md`, `CHANGELOG.md`.
- Add independent, read-only desktop/mobile Lighthouse CI baseline, three runs per six routes, advisory median targets, filesystem reports and GitHub artefacts. Pin LHCI 0.16.1 and action revisions; no deployment credentials. Keep existing local CI unchanged.
- Validation: reviewed existing portfolio workflow, engineering standards and upstream LHCI configuration at v0.16.1. New workflow execution and actual scores pending; interaction and axe-core audits remain separate. Production unchanged; no merge authorised.

## 2026-12-03 — Modern web production publication and initial validation

- Owner explicitly approved PR #122; merged validated head `30a43e71976ceb654afb8f8745070f274d6df4c5` into `main` as `11d8e5c97444892935d83a969a8c59863a94da02`. Vercel production deployment `dpl_4Aw96du8vyA7Y7VKcjcdhnehaYbG` READY; both apex and www aliases assigned to that deployment, apex redirect configured as 308 to www. Build-to-ready interval approximately 61 seconds.
- Actual production GET checks returned 200 on homepage, robots.txt, sitemap.xml, CartonCloud, analytics lab, B2B modernisation, Spend & Save, commerce integration engineering, experience and privacy. HTML canonical tags use the production domain; preview-only X-Robots-Tag absent on these ten responses. Verified DENY, nosniff, no-referrer, same-origin COOP, restricted Permissions-Policy and HSTS max-age 63072000. Robots allows public pages, disallows /api/ and declares production sitemap; XML response includes production URLs.
- [Main push CI 47076200926](https://github.com/bonvallite/developer-portfolio/actions/runs/47076200926) completed successfully. Pre-release exact-head workflows and preview HTTP security headers passed. Production runtime log query for this deployment (30-minute window, error/fatal) returned no matching groups; no configured log drains were returned. This is limited observation, not a guarantee of error-free client-side execution.
- Previous production deployment `dpl_BSbenWULeP4pZriqHsYGUXtaCDEe` / `7ad47dc7e5442763f30361fb2bad6b2fae68d12e` recorded as rollback baseline. Rollback-candidate listing denied HTTP 403; formal eligibility not verified. No rollback performed.
- Outstanding: live browser interaction/consent and real-device assessment, production Lighthouse and field Core Web Vitals; CSP deferred. Pre-release local synthetic evidence is not production benchmarking. Documentation-only update; no further application changes. Verify any resulting documentation deployment separately.

## 2026-12-03 — Modern web release assessment (not published)

- Target: draft PR #122, `fix/modern-web-foundation-20261203`. Tested source: `d9f7dd98ce53dbcc45dc5f09a824d10abaf7345c`.
- Evidence: [Portfolio checks 47072641633](https://github.com/bonvallite/developer-portfolio/actions/runs/47072641633) and [Theme engineering browser QA 47072641514](https://github.com/bonvallite/developer-portfolio/actions/runs/47072641514) completed successfully, including source safety, unit/Python tests, TypeScript, build, rendered SEO, homepage, diagram, consent and colour-system browser checks. Exact-source Vercel preview `dpl_3RhxGyPBPEh4JxiEMJ7otsdz2Uag` READY.
- Local synthetic navigation evidence: twelve samples across six routes at 1366x768 and 390x844 had observed LCP 144–244 ms, observed CLS 0, no horizontal overflow, runtime errors or unconsented tracking requests. Homepage desktop/mobile observed LCP 244/192 ms. These are local samples, not Lighthouse scores, field INP or evidence of a before/after improvement.
- Release preparation: latest observed READY production deployment `dpl_BSbenWULeP4pZriqHsYGUXtaCDEe` at `7ad47dc7e5442763f30361fb2bad6b2fae68d12e` is the baseline to verify for rollback; confirm active domain assignment and rollback eligibility before release. No production assignment, merge or rollback performed.
- Outstanding: manual screenshot assessment, deployed HTTP headers, Lighthouse comparison and explicit owner release approval. CSP deferred for compatibility review; no claim of full WCAG conformance. This documentation-only commit requires fresh exact-head CI and preview verification before merge. After approval, verify merged SHA, production deployment, both domains, key routes, indexing/security headers and consent-off behaviour; document actual post-deployment results. If a regression occurs, verify rollback target and restore the approved baseline with owner authorisation.

## 2026-12-03 — Preview indexing and dock regression candidate

- Target: draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `next.config.ts`, `tests/cinematic-home.test.mjs`, `tests/privacy-choice-layout.test.mjs`, `CHANGELOG.md`.
- Fix: CI run 47071413515 reported two stale source assertions following the dock optimisation. Commits 94f2817 and 5fc86c4 retain threshold, footer exclusion and frame lifecycle assertions without reverting the optimisation.
- Change: add an application-level preview-only X-Robots-Tag noindex, nofollow rule as defence in depth alongside Vercel's automatic preview noindex. Leave production, local builds, existing route-specific indexing rules, canonical URLs, sitemap and robots.txt unchanged. Noindex does not replace deployment authentication. Existing security headers and explicit analytics consent remain unchanged; CSP is deferred pending nonce/vendor compatibility review.
- Validation: reviewed source and Google Search Central/Vercel response-header guidance; added source assertions. Fresh CI, actual preview response headers and manual browser validation pending. Production unchanged.

## 2026-12-03 — Rendering and contact dock performance candidate

- Target: draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `app/components/QuickContactDock.tsx`, `app/globals.css`, `tests/portfolio-palette.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: avoid dock listeners on excluded routes, coalesce scroll/resize/footer notifications into one pending animation frame, skip geometry reads below the reveal threshold and cancel pending work on cleanup. Replace infinite preview shimmer with a static brand gradient; retain local lazy images, stable frames and fallback links. Correct stale remote-screenshot documentation.
- Validation: inspected prior CI and source, consulted Chrome CSS and web.dev rendering guidance, added source and browser assertions. Fresh exact-head CI, contact dock behaviour verification, preview and measured Web Vitals comparison pending. Production unchanged; no tracking or dependency changes.

## 2026-12-03 — Shared inner-page consistency candidate

- Target: draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `app/globals.css`, `app/components/cinematic-service.css`, `tests/hiring-enquiry-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: shared Flow/Experience header typography and spacing become fluid, back links reuse canonical teal and Ember focus with forced-colours fallback, demo and service navigation have 44px minimum targets, and Experience CTAs wrap. Preserve dedicated project diagram layouts, résumé reading surfaces, contact destinations, and consent.
- Validation: prior candidate `d39f1a1` passed validate in run 47070566145 and theme engineering browser run 47070566148; remaining browser QA was still in progress at inspection. Added Experience target, focus and containment assertions. Exact-head CI, preview and manual comparison pending. Production unchanged.

## 2026-12-03 — Responsive component and gallery regression candidate

- Target: draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `tests/portfolio-palette.test.mjs`, `app/cinematic-home.css`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Fix: run 47070198798 failed because the palette regression still expected the removed gallery progress-button selector. Update that selector to match the remaining interactive controls without weakening the canonical focus check.
- Change: mobile native disclosure uses 44px targets and viewport-bounded scrolling with vh/dvh fallback; case and contact grids can shrink, contact actions and email wrap. Add 320px homepage coverage and keyboard/geometry assertions. Preserve navigation destinations, consent, gallery and project content.
- Validation: diagnosed actual CI failure from job 144127341183 logs; inspected CSS and upstream architecture guidance. New exact-head CI, preview and manual visual review pending. Production unchanged.

## 2026-12-03 — Shared storefront gallery navigation candidate

- Target: draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `app/experience/StorefrontShowcase.tsx`, `app/globals.css`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: replace duplicate progress buttons with decorative progress segments, explicitly name the eleven native selection buttons, scope keyboard shortcuts to the gallery root, increase navigation/index touch targets and focus clearance, and remove animated blur from the finite arrival transition. Preserve both gallery routes, local image assets, dated capture notice, fallback links, four project cards, consent and reduced motion.
- Validation: previous candidate `1b62396` passed source/build checks; browser QA still running when inspected. Reviewed upstream accessibility guidance and authored keyboard, selection count and size checks. New exact-head CI, visual review and preview verification pending. Production unchanged.

## 2026-12-03 — Homepage visual refinement candidate

- Target: draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `app/cinematic-home.css`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: remove competing headline size overrides, retain effective desktop type scale and introduce intentional responsive tablet/mobile values, tighten mobile hero whitespace, increase supporting copy and audience label readability, and use fluid section spacing. Preserve content, CTA destinations, GSAP, gallery, project studio, palette and consent.
- Validation: source and upstream CSS architecture review; new headline text-fit and CTA size assertions authored. Previous shared CSS candidate was still in CI when inspected. Exact-head CI, preview and manual visual comparison pending; no production release.

## 2026-12-03 — Shared CSS architecture candidate

- Target: draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `app/globals.css`, `tests/portfolio-palette.test.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: selected dark-surface focus rules reuse the canonical Ember token and system Highlight in forced colours. Shared container gutters use logical inline padding without changing values or breakpoints. Keep light preview and archive contrast rules and existing route clipping; avoid blanket layout changes.
- Validation: prior candidate `52b4056` passed both jobs in Actions run 47068413515. Reviewed source and upstream CSS guidance; added source regression assertions. New exact-head CI, preview and visual comparison pending. Production unchanged.

## 2026-12-03 — Decorative motion optimisation candidate

- Target: portfolio draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `app/cinematic-home.css`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: remove infinite pulse and console float keyframes; retain static shadow, desktop perspective and existing responsive transform reset. Preserve finite GSAP hero entrance, reduced-motion handling, interactive controls and consent. No new dependencies or palette changes.
- Validation: prior candidate `34faa58` passed both jobs in Actions run 47066434163. Source review and new browser assertions authored for all existing viewport sizes. New exact-head CI, preview, manual visual review and measured performance impact pending. Dedicated upstream motion guide path returned 404 during inspection; CSS and accessibility guidance retrieved. Production unchanged.

## 2026-12-03 — Shared service focus candidate

- Target: draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `app/components/cinematic-service.css`, `tests/hiring-enquiry-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: consolidate service link and FAQ keyboard focus rules under the existing canonical Ember token; use system Highlight in forced colours. Preserve route content, consent, contact actions and the ten root tokens. No blanket global overflow or light-paper changes.
- Validation: previous candidate `ad4f378` passed source/build validation and homepage browser QA in run 47065809108; remaining browser tests were still running at inspection. New desktop/mobile focus and emulated forced-colours assertions authored; new exact-head CI and manual high-contrast review pending. Production unchanged.

## 2026-12-03 — Homepage landmark and keyboard navigation candidate

- Target: portfolio draft PR #122, `fix/modern-web-foundation-20261203`.
- Files: `app/page.tsx`, `app/cinematic-home.css`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: move main landmark inside the page wrapper, exclude repeated header/footer, make the first meaningful hero label a native skip destination without adding a tab stop, preserve focus indication and sticky-header clearance; remove inherited clipping only for this main. Existing global overflow elsewhere is intentionally unchanged pending route-level QA.
- Validation: previous candidate `7734394` passed both jobs in Actions run 47064526634; its preview was READY. New browser assertions authored, source review performed, new exact-head CI and manual visual/forced-colours QA pending. No production release.

## 2026-12-03 — Modern Web foundation candidate

- Target: JRV portfolio, `fix/modern-web-foundation-20261203`, base `7ad47dc7e5442763f30361fb2bad6b2fae68d12e` (main includes merged PR #117; older candidate records are historical).
- Files: `app/cinematic-home.css`, `tests/portfolio-palette.test.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- Change: inherit canonical colours, scope the existing homepage border shade separately, consolidate homepage focus colour to the canonical focus token and document the alias. Nested components may now inherit the canonical border rather than the homepage shade; visual comparison required. No root palette, consent, content, dependencies or production changes.
- Validation: source review and regression assertions updated. Exact-head CI, responsive visual comparison and keyboard testing pending. Official legacy scanner not executed. Release requires separate approval.

## 2026-11-29 - Non-floating privacy choices candidate

- **Target:** JRV developer portfolio, review branch `fix/privacy-notice-footer-20261129`, based on main `1c874fdbbe1109dc3e3419ce9fba90543915f252`. No Shopify theme or production change.
- **Files:** `app/components/ConsentManager.tsx`, `app/components/consent-manager.css`, `app/layout.tsx`, `app/privacy/page.tsx`, `app/components/QuickContactDock.tsx`, `app/globals.css`, `app/components/cinematic-service.css`, `tests/privacy-choice-layout.test.mjs`, `tests/mobile-privacy-accessibility-browser-qa.mjs`, `tests/homepage-browser-qa.mjs`, `tests/site-analytics.test.mjs`, `tests/consent-first-paint-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/ENQUIRY_JOURNEY.md`, `README.md`, `CHANGELOG.md`.
- **Change and reason:** Remove the persistent floating privacy pill and desktop overlay; keep a compact in-flow initial notice with existing pre-paint suppression. After either saved choice, only a discreet ordinary end-of-page settings control remains. Manual reopening stays in the footer, and the contact dock hides when that footer is visible. Remove obsolete privacy-specific mobile spacing. Preserve explicit analytics opt-in, storage key, withdrawal reload, Escape dismissal without consent, JRV tokens and contact options.
- **Documentation:** Updated implementation comments, public privacy wording, maintained design rules/history, README and enquiry journey; preserve prior release records.
- **Validation:** Reviewed current source and existing regression contracts, updated source and browser tests for normal flow, footer-only reopening, keyboard focus, both saved decisions, reloads, first-paint suppression, and contact access. Exact-head CI, preview and visual verification pending; no claim of legal compliance or external vendor audit.
- **Release/recovery:** Unmerged review branch; main remains at the verified base until separate approval.

## 2026-11-29 - Hero select accessibility and QA fix

- Files: app/theme-engineering/HeroSimulator.tsx, CHANGELOG.md.
- Browser run 46209084115 timed out on exact Template label; explicit accessible names for hero selects avoid option text affecting name matching. Build and portfolio checks passed on 449803c. New CI verification pending.

# Portfolio changelog

## 2026-11-29 - Expanded Theme Engineering regression checks

- **Files:** tests/theme-engineering/browser-qa.mjs, CHANGELOG.md.
- **Why:** cover stable slide IDs, reordering/removal, template isolation, inclusive/exclusive campaign boundaries, invalid dates, reduced-motion replay, animated final stage and computed JRV background/foreground at three viewport widths.
- **Validation:** tests authored; exact-head CI results pending. No production merge.


## 2026-11-29 - Service-led Theme Engineering presentation

- **Files:** EngineeringLab.tsx, theme-engineering.css, route README, CHANGELOG.md.
- **Why:** prioritise client outcomes, hero simulator access, section navigation and shared JRV action styling. Keep hero text visible during entrance motion and bound source inspector height.
- **Validation:** source review only; exact-head CI and visual review pending. No production merge.


## 2026-11-29 - Hero template reuse and campaign scheduling

- **Files:** HeroSimulator.tsx, CHANGELOG.md.
- **Why:** independent homepage, collection and landing instances; per-template date settings and separate customer preview with evergreen fallback. UTC date-only simulation; start inclusive/end exclusive. Illustrative Liquid schedule source requires Shopify timezone, caching and syntax validation.
- **Validation:** source review only; exact-head build and browser QA pending. No production merge.


## 2026-11-29 - Hero source inspector candidate

- **Files:** HeroSimulator.tsx, CHANGELOG.md.
- **Why:** illustrate static group IDs, section/group/slide schemas, nested JSON and GSAP-driven source tab selection with relevant line highlights. No live Shopify execution.
- **Validation:** source review only; exact-head build, browser QA and Shopify syntax validation pending. No production merge.


## 2026-11-29 - Independent hero block groups

- **Files:** HeroSimulator.tsx, CHANGELOG.md.
- **Why:** independent regular/campaign slides, stable local IDs, selection, add/remove/reorder and matching nested JSON. Keep one to eight slides per group in this educational model; fixed groups are not deletable.
- **Validation:** source review; build and browser QA pending. No production merge.


## 2026-11-29 - Nested hero simulator candidate

- **Files:** HeroSimulator.tsx, EngineeringLab.tsx, CHANGELOG.md.
- **Why:** illustrate merchant settings, nested JSON groups, slide schema and Liquid media rendering with scoped GSAP replay and existing JRV styles. Fictional media and shared sample settings; not executable Shopify code.
- **Validation:** exact-head build and browser checks pending; no production merge.


## 2026-11-29 - Merchant-managed theme architecture narrative

- **Files:** app/theme-engineering/EngineeringLab.tsx, CHANGELOG.md.
- **Why:** explain reusable hero sections, nested blocks, JSON settings and developer versus merchant responsibilities with fictional filenames. Preserve existing interactive labs and shared palette.
- **Validation:** source review only; exact-head build and browser QA pending. No production merge or Shopify changes.


## 2026-11-29 - Theme Engineering palette alignment candidate

- **Files:** app/theme-engineering/theme-engineering.css, docs/JRV_DESIGN_SYSTEM.md, CHANGELOG.md.
- **Why:** replace independent green/gold interface with existing Obsidian/Electric Teal/Ember tokens; preserve fictional product artwork and intentional light previews. Improve focus, selected tabs and touch targets. No homepage or global token changes.
- **Validation:** source mapping reviewed against v1.15; CI and visual preview pending. No production merge.


## 2026-11-27 - Mobile first-paint stability candidate (PR #107 draft)

- **Files:** ConsentManager.tsx, consent-manager.css, root layout comment, consent-first-paint and performance browser tests, CI, README and design/logistics guides.
- **Why:** exact-head 3d66e3a passed full CI (45951631001) and Vercel preview was READY, but all six mobile synthetic routes reported 0.3028 layout shift. The shared in-flow privacy notice inserted after hydration is a likely cause. Server-render initial notice and use a constant localStorage visibility bootstrap before content; retain existing analytics consent and contact layout. No new cookies, external requests or palette changes.
- **Validation:** prior candidate HTTP 200 and full suite passed. New browser tests exercise pre-hydration first/stored views, normal first/returning visits, local shift target <=0.1 and no optional requests. Attribution and exact-head results pending. No production merge.


## 2026-11-27 - Integrated logistics QA and navigation hardening (PR #107 draft)

- **Files:** recovery engine and RecoveryLab.tsx, engineering case-study page/CSS, whole-page and performance browser tests, CI, README and maintained guides.
- **Why:** correct Phase 9 narrow state inference; make nine new modules directly navigable on mobile/desktop and include the route in performance sampling. No palette changes, new dependencies or external calls.
- **Validation:** combined Phase 7/8 passed both jobs in 45950982152. Phase 9 unit/safety/Python checks passed but TypeScript failed in 45951246348; browser skipped. New typed contract and QA checks require exact-head revalidation, preview inspection and confidentiality approval before release.


## 2026-11-27 - Proposed incident recovery and checkpointed retry lab (PR #107 draft)

- **Files:** RecoveryLab.tsx, recovery-lab.css, lib/logistics-recovery-demo.mjs, case-study page, unit/browser tests, CI, maintained guides and README.
- **Why:** demonstrate proposed event deduplication, monotonic tracking, partial-write checkpoints, virtual backoff, dead-letter and administrative replay without external effects. Serial in-memory model only; no durable or distributed guarantees. Existing portfolio and palette retained.
- **Validation:** Phase 8 source/build job passed in 45950982152, including corrected freight types; browser job was running at start. Six dedicated regression groups and browser checks added; exact-head verification pending. No production merge.


## 2026-11-27 - Dynamic Liquid notification studio and freight type correction (PR #107 draft)

- **Files:** NotificationStudio.tsx, notification-studio.css, lib/logistics-notification-demo.mjs, FreightJourney.tsx, case-study page, unit/browser tests, CI, maintained guides and README.
- **Why:** render fixed Liquid templates from typed stored data, model early ETA and later milestones, channel fallback and failure gates; correct three implicit-any callback errors in FreightJourney reported by CI. No merchant template, real recipient, provider send or production changes. Existing portfolio and palette retained.
- **Validation:** Phase 7 run 45950692426 failed TypeScript; browser job skipped. Phase 6 source/build passed in 45950402425 with browser checks running at start. New dedicated tests added; exact-head validation pending. No production merge.


## 2026-11-27 - Animated physical cold-chain freight journey (PR #107 draft)

- **Files:** FreightJourney.tsx, freight-journey.css, lib/logistics-freight-demo.mjs, case-study page, unit/browser tests, CI, maintained guides and README.
- **Why:** show the physical lifecycle and corresponding digital events using calculated carton weights, regional allocation, schematic truck motion and explicit failure/bypass branches. No real packing, shipment, tracking, sensor data, notifications or provider calls. Existing portfolio and palette retained.
- **Validation:** Phase 5 passed both jobs in run 45949948535; Phase 6 source/build passed in run 45950402425 with browser checks running at start. New dedicated tests added; exact-head validation pending. No production merge.


## 2026-11-27 - Local webhook, REST and GraphQL workbench (PR #107 draft)

- **Files:** ApiPlayground.tsx, api-playground.css, lib/logistics-api-demo.mjs, case-study page, unit/browser tests, CI, maintained guides and README.
- **Why:** execute eleven local allowlisted operations with editable JSON, method/auth/validation gates, computed outputs, separate GraphQL error envelopes and trace animation. No external requests, provider writes or real credentials. Existing portfolio and palette retained.
- **Validation:** Phase 4 passed both jobs in run 45949490767; Phase 5 source/build passed in run 45949948535 with browser checks still running at start. New dedicated tests added; exact-head validation pending. No production merge.


## 2026-11-27 - Executable OAuth and security laboratory (PR #107 draft)

- **Files:** SecurityLab.tsx, security-lab.css, lib/logistics-security-demo.mjs, case-study page, unit/browser tests, CI, maintained guides and README.
- **Why:** show real local HMAC verification and tampering, simulated OAuth state/cookie/TTL/replay and permission gates, offline grant and Basic/Bearer checks with explicit failure boundaries. No actual provider authentication or production credentials. Existing palette and projects retained.
- **Validation:** Phase 3 passed both jobs in run 45949064306; Phase 4 source/build passed in run 45949490767 with browser checks still running at start. New dedicated tests added; exact-head validation pending. No production merge.


## 2026-11-27 - Documented 29-key metafield explorer (PR #107 draft)

- **Files:** MetafieldExplorer.tsx, metafield-explorer.css, lib/logistics-metafield-demo.mjs, case-study page, unit/browser tests, CI, maintained guides and README.
- **Why:** expose the 22 ETA and seven tracking keys with calculated/conditional values, illustrative types, previous/attempted/stored state, GraphQL variables and Liquid access previews. Preserve independent ETA and carrier write paths; do not invent a tariff or send anything. No new tokens or production changes.
- **Validation:** Phase 3 source/build passed in run 45949064306; browser job was still running at start. New dedicated tests added; exact-head validation pending. No production merge.


## 2026-11-27 - Executable Worker function inspector (PR #107 draft)

- **Files:** WorkerFunctionLab.tsx, worker-function-lab.css, lib/worker-function-lab.mjs, existing engineering page, tests/worker-function-lab.test.mjs, tests/worker-function-browser-qa.mjs, CI, maintained guides and README.
- **Why:** expose eleven real local example functions with editable JSON, edge cases, validation and scoped result animation; preserve existing diagrams, source boundaries and palette. No provider calls or production changes.
- **Validation:** Phase 2 source/build job passed in run 45948599782; its browser job was running when work began. New dedicated tests included; exact-head validation pending. No production merge.


## 2026-11-27 - Scroll-driven fourteen-chapter logistics tour (PR #107 draft)

- **Files:** LifecycleTour, LifecycleTopology, LifecycleStudio, lifecycle-tour.css, case-study page, lib/logistics-tour.mjs, lib/logistics-lifecycle-demo.mjs, unit/browser tests and CI, maintained guides and README.
- **Why:** add scroll-observed architecture and explicit app return, physical handover and scan paths while retaining local simulation. No pinning, new tokens or production API calls.
- **Validation:** prior phase passed both GitHub Actions jobs in run 45947771464 at d0186e0. New dedicated regression and browser checks added; exact-head candidate validation pending. No production merge.


## 2026-11-27 - Closed-loop logistics studio (draft)

- **Files:** existing engineering route, new LifecycleStudio and scoped CSS, lib/logistics-lifecycle-demo.mjs, tests/logistics-lifecycle.test.mjs, docs/LOGISTICS_LIFECYCLE_STUDIO.md, maintained GSAP/design guides and README.
- **Why:** replace purely illustrative playback with a local computed event trace, SVG packet motion, editable scenarios and request/response inspector. Preserve all older labs and routes; no production systems or secrets involved.
- **Validation:** regression tests added; exact-head CI and preview review pending at this commit. No production merge or deployment.


## 2026-11-26 - Publish GSAP animation foundation and interactive engineering diagrams (PR #106, JRV v1.15)

- **Approval and commit:** PR #106 merged into `main` as `7ec6d0c3bc74142b091859b96675b162bcfc1933` after owner approval of exact source `1c91d931cefe2672db5eb54fc2461a2a19e8f4a5`. Source/build/SEO and all responsive browser suites passed in [GitHub Actions 45782301947](https://github.com/bonvallite/developer-portfolio/actions/runs/45782301947). Exact-head preview `dpl_4VysrqHHS8Bi4G4h45Gi9WVTQguF` READY; production `dpl_3vENrX4TXaUPDbVqMj9K3sXWGsnk` READY and assigned to both `www.jrvallite.com` and `jrvallite.com`.
- **Affected source and dependencies:** `package.json` pins `gsap@3.15.1` and `@gsap/react@2.1.2`; `app/components/GsapHeroMotion.tsx`, `useDiagramStageMotion.ts`, `app/page.tsx`, `app/cinematic-home.css`, `app/shipping-integration/ShippingFlowMotion.tsx`, its route and stylesheet; `app/projects/commerce-integration-engineering/SystemsLab.tsx` and CSS; `app/cartoncloud-integration/IntegrationLab.tsx` and CSS; `app/projects/spend-and-save/SpendSaveSystemMap.tsx` and CSS. Preserved explanatory inline source comments and previous styling/behaviour boundaries.
- **What and why:** Add accessible, scope-cleaned GSAP motion where sequences explain system responsibilities: homepage entrance, replayable shipping-rate diagram, selectable Shopify integration events, failure-aware CartonCloud trace, and manually selected Spend & Save layers. Reduced-motion visitors retain static information and step controls. Demos are illustrative, not production traces or API actions. No ScrollSmoother, scroll hijacking, actual Shopify/customer messages, GTM/GA4 account changes or modifications to production Shopify theme/Workers.
- **Tests and maintained docs:** `.github/workflows/portfolio-ci.yml`, `tests/gsap-integration.test.mjs`, `tests/gsap-hero-browser-qa.mjs`, `tests/gsap-diagrams.test.mjs`, `tests/gsap-diagrams-browser-qa.mjs`, related CartonCloud source assertion, `docs/GSAP_INTEGRATION.md`, `docs/JRV_DESIGN_SYSTEM.md` v1.15, `README.md`, and this changelog. Validation covers mobile/desktop reduced-motion, playback failure gates, shipping replay, privacy/hiring and existing commerce regressions. Automated tests do not prove real-event processing or third-party compliance.
- **Known follow-up:** The pre-existing fixed mobile Discuss a project dock may overlap a long diagram at certain scroll positions. This was recorded during preview screenshot review; treat as separate mobile UX work, not an unverified GSAP performance improvement. The repository still does not commit `package-lock.json`; direct version pins do not guarantee transitive reproducibility.


## 2026-11-26 - Align CartonCloud accessibility regression with optional GSAP playback (candidate fix)

- **Files:** `tests/cartoncloud-story.test.mjs`, `docs/GSAP_INTEGRATION.md` and `CHANGELOG.md`. The old source assertion required a literal `aria-live="polite"` even though the new failure-aware autoplay intentionally turns announcements off while stages advance, returning to polite on manual selection. The test now verifies that specific conditional expression and the unchanged `stopAt` failure gate.
- **Reason:** Keep screen-reader narration useful without spamming announcements during a voluntary, timed walkthrough. This adjusts a static source expectation, not the business scenario result or network behaviour.
- **Validation:** First expanded-head CI run `45782044406` identified the assertion mismatch; rerun exact-head GitHub source/build/browser QA and Vercel preview after updating this test. No production merge.


## 2026-11-26 - Animate only diagram paths that explain commerce engineering (PR #106 draft)

- **Scope / base:** GSAP v1.15 candidate feature PR #106, continuing from tested source `94e651162bfb322d5e2fb95a9832b670f77228e6` while published production stays on `e6c066e6b10ce531774aed0ac473124f3e8707e2`.
- **New reusable motion:** `app/components/useDiagramStageMotion.ts` scopes GSAP transformations to the current manually selected React stage, with reduced-motion matching and cleanup on route/step updates. The hook never changes business decisions, event results, tracking or accessibility state.
- **Shipping responsibility map:** `app/shipping-integration/ShippingFlowMotion.tsx` (new), `app/shipping-integration/page.tsx` and `app/shipping-integration/shipping-case-study.css`. On view, show three integration services, decorative arrows and a conceptual checkout outcome in sequence; explicit Replay. All content remains visible without hydration and no real checkout or rates API is accessed. A page-scoped ScrollTrigger is the only newly registered plugin.
- **Shopify App Engineering:** `app/projects/commerce-integration-engineering/SystemsLab.tsx` and `engineering-lab.css`. Add Play/Pause for the selected fictional event journey. Animate currently active architecture nodes, event-track item and inspector, preserving three flow types, existing manually selected steps, click interactions, API/evidence boundary disclaimers, and no live calls.
- **CartonCloud:** `app/cartoncloud-integration/IntegrationLab.tsx` and `integration-lab.css`. Add optional playback of six example stages; invalid-authentication scenario MUST stop at verification, and failed-write scenario MUST stop at the write boundary. Preserve disabled future steps, safe-recovery notes and no real network calls.
- **Spend & Save:** `app/projects/spend-and-save/SpendSaveSystemMap.tsx` and `spend-save-visual.css`. Highlight active configuration/storefront/Flow/confirmation layer and code on manual selection only. No automatic gift commits, threshold changes or sent email.
- **Tests and documentation:** `tests/gsap-diagrams.test.mjs` and `tests/gsap-diagrams-browser-qa.mjs` check stage gating, SSR visibility, replay, responsive/reduced motion and JavaScript errors. `.github/workflows/portfolio-ci.yml` retains old suites and collects project-diagram screenshots. Updated `docs/GSAP_INTEGRATION.md`, `docs/JRV_DESIGN_SYSTEM.md` v1.15 candidate, `README.md` and inline TSX/CSS comments.
- **Why:** Replace generic decorative motion with storytelling at genuine system boundaries while preserving privacy, performance, JRV palette, and accessible static explanations. No Shopify theme, pa-theme-changelog, production Worker, Klaviyo/GTM/GA4 or customer-order data was modified.
- **Validation:** Exact-head unit/TypeScript/build/source safety, full desktop/mobile Chrome QA, preview screenshots and Vercel READY required before merging; not yet verified at this new commit.


## 2026-11-26 - GSAP and React animation foundation (draft)

- **Repository/base:** `bonvallite/developer-portfolio` `main` commit `e6c066e6b10ce531774aed0ac473124f3e8707e2`. Isolated feature branch, not an approved production change.
- **Affected files:** `package.json`, `app/components/GsapHeroMotion.tsx` (new), `app/page.tsx`, `app/cinematic-home.css`, `tests/gsap-integration.test.mjs` (new), `tests/gsap-hero-browser-qa.mjs` (new), `.github/workflows/portfolio-ci.yml`, `tests/portfolio-palette.test.mjs`, `docs/GSAP_INTEGRATION.md` (new), `docs/JRV_DESIGN_SYSTEM.md`, `README.md` and `CHANGELOG.md`.
- **Purpose and behaviour:** Introduce stable pinned `gsap@3.15.1` and `@gsap/react@2.1.2` for the Next.js 15 / React 19 portfolio. Use a small scoped, transform-only hero entrance, React hook cleanup and reduced-motion matching; preserve complete server-rendered text, accessible contact/experience links, site consent-first analytics, JRV tokens, and every existing case study. Correct the CSS documentation that previously claimed no animation library was used. No ScrollTrigger, new external tracking, extra global scrolling handler or content changes.
- **Dependency practice:** The repository does not currently contain a tracked `package-lock.json`; CI already invokes `npm install`. Keep that convention and pin the two new direct versions, while noting that a separately approved lockfile policy would improve transitive reproducibility.
- **Validation:** Source tests for version pins and safe animation, Chrome QA on reduced-motion mobile and full-motion desktop, TypeScript/build/SEO/safety, all published browser suites and exact-commit Vercel preview to be verified before merge. During the first CI run, a source-only test was corrected to distinguish the documentation comment explaining unused ScrollTrigger from an actual plugin import/registration; no runtime file changed. No Shopify theme, Worker, real customer data, GTM, Clarity account settings or Klaviyo changes.


## 2026-11-24 - Technical-first lab discoverability (draft)

- Moved architecture, workflow, and code explorer above the original storefront demo; added four responsive jump links and direct homepage CTA to `#technical-lab`. Preserved existing projects and gallery.
- Updated `app/projects/storefront-engineering/page.tsx`, `storefront-engineering.css`, `app/page.tsx`, source tests, case-study documentation, and inline comments.
- Previous commit `1da5b550` passed GitHub workflow #542 and Vercel; corrected a literal newline syntax issue in the source tests. New technical-first changes require fresh CI and direct visual review; no production deployment.



## 2026-11-24 - Additive homepage showcase (draft)

- Added a standalone brand-neutral Commerce Experience Lab feature after Selected Work, preserving all existing case-study cards, order, published-store gallery and navigation.
- Added responsive JRV-styled static preview, technology tags, CTA and explicit fictional-demo disclaimer.
- Affected: `app/page.tsx`, `app/cinematic-home.css`, case-study documentation and this changelog. Inline comments added.
- Validation: GitHub commits verified; latest previous Vercel status was pending. New commit build, safety checks and responsive QA remain unverified. No merge or production deployment.



## 2026-11-24 - Component-to-code explorer (draft)

- Added three selectable fictional storefront components (hero, navigation, product panel), each with original Liquid/CSS/JavaScript examples and a synchronised local preview.
- Navigation disclosure and product option controls use local state only. No client assets, checkout, external API or tracking added.
- Affected: `app/projects/storefront-engineering/page.tsx`, `storefront-engineering.css`, source tests, case-study documentation, and changelog. Inline comments updated.
- Validation: GitHub commits confirmed; build, automated tests and browser QA not yet executed. No production changes.



## 2026-11-24 - Interactive diagrams and workflow (draft)

- Added selectable five-stage architecture diagram and five-step fictional customer workflow, with accessible button states and responsive CSS.
- Affected: `app/projects/storefront-engineering/page.tsx`, `storefront-engineering.css`, `tests/storefront-engineering-source.test.mjs`, `docs/STOREFRONT_ENGINEERING_CASE_STUDY.md`, and this changelog.
- Updated inline comments, added source-level assertions. GitHub commits verified; runtime tests, browser QA and build remain pending. No theme or production change.



## 2026-11-24 - Link commerce experience lab from homepage (draft)

- Added a direct route from the selected-work footer to `/projects/storefront-engineering`, preserving the four flagship cards and existing eleven-site gallery.
- Updated the case-study source tests to check the new fictional copy and absence of client names and proprietary file markers.
- Affected: `app/page.tsx`, `tests/storefront-engineering-source.test.mjs`, case-study documentation and this changelog. Updated inline comments.
- Validation: committed on PR #105 branch; CI, browser QA and production publication not yet verified.



## 2026-11-24 - Brand-neutral content-to-commerce polish (draft)

- Replaced client-specific case-study copy, product examples and proprietary source-path references with a fictional storefront and original educational code samples.
- Added a four-stage information-to-shopping narrative and interactive Liquid/CSS/JavaScript explorer; preserved local navigation, PDP options and delivery-input demonstrations.
- Affected: `app/projects/storefront-engineering/page.tsx`, `storefront-engineering.css`, `docs/STOREFRONT_ENGINEERING_CASE_STUDY.md`, and this changelog. Existing JRV palette unchanged; no Shopify theme files edited.
- Validation: GitHub changes committed; CI, browser and build verification pending. No production deployment.


## 2026-11-24 - Evidence-led skills showcase (draft PR #105)

- Added six responsive capability cards to the storefront-engineering case study: Figma-to-Shopify, navigation, PDP engineering, integrations, optimisation and release documentation.
- Affected: `app/projects/storefront-engineering/page.tsx`, `storefront-engineering.css`, case-study documentation and this changelog. Inline comments updated.
- Purpose: show what the engineer does, with implementation evidence instead of generic skills badges or invented business metrics.
- Validation: GitHub writes completed; build, source tests and browser QA remain pending. No live Shopify or portfolio production change.



## 2026-11-24 - Draft storefront engineering interactive case study

- **Scope:** New `/projects/storefront-engineering` route with original, fictional homepage, menu, PDP and delivery input demonstrations, architecture mapping, and service-led contact choices.
- **Affected files:** `app/projects/storefront-engineering/page.tsx`, `layout.tsx`, `storefront-engineering.css`, `docs/STOREFRONT_ENGINEERING_CASE_STUDY.md`, `tests/storefront-engineering-source.test.mjs`, maintained JRV design documentation and this changelog.
- **Design:** Reuse existing JRV Obsidian/Teal/Ember tokens; no palette or favicon changes. No Peter Augustus theme files edited.
- **Boundaries:** No actual production Liquid source, customer data, internal Figma links, real shipping decisions, new analytics or checkout requests. Demo is illustrative, not an audited performance result.
- **Validation:** Source-level test added. CI, browser QA, visual review and production publication remain pending. Branch is draft only.



## 2026-11-23 - Publish mobile privacy and consent accessibility (PR #103, JRV v1.14)

- **Approval and release:** PR #103 merged into `main` as `ae92409dda03541da0303552e228e4363113bf94` after owner approval of tested head `78b15a1be7179ad1716b88db0e94f7f24d4e1f04`. GitHub Actions `45100658874` passed full source/build, rendered SEO and all Chrome browser suites. Vercel preview `dpl_FVu6qw5M86JCfTPshev6roeKcDTR` was READY. Production Vercel deployment `dpl_6HpFimqrgbTKW8tJi6oavZ1cnGWf` confirmed READY at merge SHA `ae92409`, assigned to both `www.jrvallite.com` and `jrvallite.com`. Post-merge GitHub Actions `45103204365` source/build/SEO validation passed; the full browser suite passed on exact PR head as designed.
- **Behaviour and purpose:** On <=800px screens place privacy consent notice in normal document flow above homepage and case studies; hide the redundant fixed settings pill only while the full consent panel is expanded, return it on closing, and reserve space for merchant/hiring contact notes and the case-study dock. Accessible heading, Escape dismissal without consenting, focus on deliberate reopening, and focus restoration after choosing a preference. Optional analytics remain OFF without explicit acceptance.
- **Affected source:** `app/components/ConsentManager.tsx`, `app/components/consent-manager.css`, `app/layout.tsx`, `app/components/cinematic-service.css`, `app/globals.css`, and public `app/privacy/page.tsx`; preserve existing source comments and conventions. QA: `tests/privacy-choice-layout.test.mjs`, `tests/mobile-privacy-accessibility-browser-qa.mjs`, `tests/homepage-browser-qa.mjs`, `.github/workflows/portfolio-ci.yml`, and `tests/portfolio-palette.test.mjs`.
- **Documentation:** Maintained `docs/JRV_DESIGN_SYSTEM.md` updated to published v1.14; `docs/ENQUIRY_JOURNEY.md`, README and CHANGELOG updated while historical v1.13/earlier records are preserved.
- **Validation and bounds:** First QA candidate `aa44989` passed GitHub run `45099555502`; screenshots revealed remaining overlay and were corrected in `78b15a1`. Final screenshots and GitHub run `45100658874` passed. No new third-party tags, GTM/GA4 config, actual email sends, Shopify theme/Worker changes or exposure of client data. Automated browser checks are not comprehensive manual assistive-technology tests or legal compliance verification.


## 2026-11-23 - Visual QA refinement for privacy-settings overlap (candidate)

- **Observed:** PR #103 source/browser CI passed at `aa449899` in GitHub Actions `45099555502`; its real Chrome screenshots confirmed the full privacy notice was in normal flow on mobile, but the small redundant fixed settings pill still covered first-screen hero text. The closing contact disclosure also sat beneath the pill in the element screenshot. The optional case-study dock used only 47px bottom clearance, less than the fixed settings pill's height plus safe inset.
- **Affected files:** `app/components/ConsentManager.tsx` comments, `app/components/consent-manager.css`, `app/layout.tsx` comments, `app/components/cinematic-service.css`, `app/globals.css`, `tests/homepage-browser-qa.mjs`, `tests/privacy-choice-layout.test.mjs`, `tests/mobile-privacy-accessibility-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/ENQUIRY_JOURNEY.md`, `README.md`, `app/privacy/page.tsx` and this changelog.
- **Correction:** Hide the fixed settings pill only while the full mobile notice is expanded; it returns after Escape, Reject, Allow or closing, with the prior keyboard focus behaviour. Reserve blank space below the mobile contact note and raise the mobile case-study dock above the persistent control, using safe-area insets. Do not change consent state transitions, GTM/Clarity/Vercel integrations, the site's approved colours or content, or Shopify themes and Workers.
- **Validation:** First candidate's full CI passed, but the refined exact-head source and browser CI, responsive screenshots, and READY Vercel preview are **pending**. No production release.


## 2026-11-23 - Mobile privacy panel and contact accessibility (draft)

- **Base:** JRV v1.13 publication `46c8ad575d60700270098fb497053949b9f3a413`. This change is in a separate draft branch and is not yet merged or published.
- **Affected source:** `app/components/ConsentManager.tsx`, `app/components/consent-manager.css`, `app/layout.tsx`, and `app/privacy/page.tsx`. The pre-consent fixed panel covered contact CTAs on mobile. Place it ahead of main content in normal document flow up to 800px. Maintain the fixed settings control and add mobile bottom scroll allowance and safe-area inset; preserve JRV obsidian/teal/Ember palette. Add a labelled heading, `aria-controls`, Escape dismissal that does not accept tracking, focus on deliberate reopening, and focus restoration after decisions.
- **Tests:** `tests/privacy-choice-layout.test.mjs`, `tests/mobile-privacy-accessibility-browser-qa.mjs`, `.github/workflows/portfolio-ci.yml`, and `tests/portfolio-palette.test.mjs`. Check 320/390/768/1366 viewports, notice-versus-content geometry, consent-off network requests, keyboard interactions, project/hiring contact access, and rendered screenshots. Keep all previously published browser suites.
- **Docs:** `docs/JRV_DESIGN_SYSTEM.md` v1.14 candidate, `docs/ENQUIRY_JOURNEY.md`, `README.md`, `CHANGELOG.md`, and the public privacy notice. The historical 19 Nov analytics audit and v1.13 release record remain preserved.
- **Boundary:** No underlying consent opt-in changes, vendor setup, customer data, direct email sending, Shopify themes, Workers or analytics configuration. Validation is **pending**: exact PR GitHub CI, Vercel READY preview, browser screenshots, and manual assistive-technology testing where available. Do not claim compliance or measured conversion improvements.


## 2026-11-23 - Publish hiring and merchant enquiry journeys (PR #102, JRV v1.13)

- **Approval and release:** Owner approved the reviewed proposal. PR #102, source `b8fdc07277d84f6ca70d6703ab4f7172d5f2bf07`, merged to `main` as `ba78cd8ae6688e06411d965428deef490899ba84`. Vercel preview `dpl_2T9NHfJC7CW4Bff2W5jgDog6kJt5` and production deployment `dpl_8biWWYLeNYHi4n7txq9KmuVdF47X` were READY. Both www and apex domains were assigned. Source and browser CI succeeded at `45096347418`; post-merge source CI succeeded at `45097176393`. Browser suites run on PRs, not post-merge pushes.
- **Change and rationale:** Four service pages now distinguish project enquiries from hiring roles in both the hero and the responsive closing cards, preserving static mailto templates and accessible links. `/experience` leads hiring users through a fixed `?intent=hiring` marker to the existing homepage composer, whose optional description is not exposed in the DOM href, URL or analytics. Corrected obsolete third-party screenshot copy on Experience. The release corrects a mismatched visitor journey; no increase in conversion or delivered email has been measured.
- **Files and documentation:** Runtime changes in `app/components/ServicePage.tsx`, `app/components/cinematic-service.css`, `app/components/LeadComposer.tsx`, and `app/experience/page.tsx`. Source/browser regression tests and CI updated in PR #102. Post-release publication record updates `docs/JRV_DESIGN_SYSTEM.md`, `docs/ENQUIRY_JOURNEY.md`, `README.md`, `tests/portfolio-palette.test.mjs` and this changelog. No JRV palette tokens, favicon, other projects, client data, Shopify theme, Worker, GTM or GA4 changes.
- **Validation:** Exact PR-head GitHub Actions `45096347418` passed both `validate` and `case-study-browser-qa` with desktop/mobile screenshots reviewed. Vercel READY proves successful deployment and domain alias assignment; independently verified public-page HTTP availability and real-world message delivery require separate evidence. The pre-existing mobile consent-panel overlap is tracked as a separate usability item and was not altered by this release.


## 2026-11-23 - Improve the visual QA evidence for the hiring draft

- **Reason:** Review of PR #102's first Chrome screenshot artefacts found that the pre-existing privacy-choice panel obscured the lower mobile contact card. That overlay is present before a visitor chooses consent, not a defect introduced by this PR.
- **Affected files:** `tests/hiring-enquiry-browser-qa.mjs`, `docs/ENQUIRY_JOURNEY.md`, `CHANGELOG.md`. Explicitly choose **Reject optional** before collecting screenshots, then capture the full contact-choice element and composer rather than a partially obstructed viewport. Continue asserting no optional analytics requests or tracking events. Do not alter consent runtime, page copy, underlying CTA logic or source privacy rules.
- **Validation:** Re-run exact-head GitHub Actions and inspect refreshed desktop/mobile artefacts before declaring the draft reviewed. A separate future usability decision may evaluate the initial consent panel without disabling privacy controls.

## 2026-11-23 - Differentiate merchant and hiring journeys (draft)

- **Base:** `310461d7e941ec82cfd0e683a115247311578321` (JRV v1.12 production); this is a distinct draft PR, not a production update.
- **Affected routes/files:** `app/components/ServicePage.tsx`, `app/components/cinematic-service.css`, `app/components/LeadComposer.tsx`, `app/experience/page.tsx`, `tests/hiring-enquiry.test.mjs`, `tests/hiring-enquiry-browser-qa.mjs`, `.github/workflows/portfolio-ci.yml`, `docs/ENQUIRY_JOURNEY.md`, `docs/JRV_DESIGN_SYSTEM.md`, `README.md`, `tests/portfolio-palette.test.mjs` and this changelog.
- **Changes and why:** Four service routes previously offered a project-draft template for hiring visitors. Add distinct, accessible project and role actions in the hero and closing cards; use a separate static hiring mailto template with fixed source/intent markers. Experience page now offers a hiring CTA that opens the existing homepage contact composer with a *fixed category marker only* and corrects a stale statement about external screenshots. Improve role-specific composer heading and placeholder without collecting or storing the description.
- **Privacy, colour and evidence:** No new APIs, cookies, tracking services, customer data, URL-carried free text or sensitive values; do not send an actual email. Preserve the 11 website links, original CartonCloud case study, Shopify App Engineering lab, four project cards and ten published JRV colour tokens. Maintained design-system candidate v1.13 and documentation are updated.
- **Validation:** New source and desktop/mobile browser regression tests added; require GitHub Actions exact-head checks, mobile screenshots, and Vercel preview before any publication. Production unchanged.


## 2026-11-23 - Publish portfolio hardening through PR #101

- **Release:** Owner approved deploying the next portfolio hardening package. PR #101 merged into `main` as `7ec0548e5b1837145f067c902cbfe660e7fe5d15`; exact reviewed candidate `4aa0db4fb54da8ee5867b79881794893b68d95a3`. The unrelated older draft PR #99 was not merged.
- **Affected files:** `app/experience/StorefrontPreview.tsx`, `app/experience/StorefrontShowcase.tsx`, `app/data/storefronts.ts`, `app/page.tsx`, `app/experience/page.tsx`, `app/cinematic-home.css`, `app/globals.css`, `app/shipping-integration/page.tsx`, `app/shipping-integration/shipping-case-study.css`, `app/opengraph-image.tsx`, `app/layout.tsx`, `app/privacy/page.tsx`, `docs/STOREFRONT_CAPTURE_WORKFLOW.md`, `docs/JRV_DESIGN_SYSTEM.md`, `README.md`, `CHANGELOG.md`, `.github/workflows/portfolio-ci.yml` and affected unit/browser/SEO tests.
- **Why / effect:** Remove external WordPress mShots fallback, keep all 21 same-origin WebP captures and direct-site links, make the shipping integration case study readable at mobile and desktop sizes, provide first-party social preview imagery, and prevent future PRs from silently skipping browser suites. Preserve all 11 website links, original four cards, published Shopify App Engineering and earlier CartonCloud, source-safe fictional examples and existing canonical colours.
- **Validation:** First candidate `7e71608` failed one outdated version-string assertion, fixed at `4aa0db4`. GitHub Actions run `45084247730`: `validate` SUCCESS, `case-study-browser-qa` SUCCESS, including source safety, unit, Python, TypeScript, build, rendered SEO and responsive colour/browser tests. Vercel preview `dpl_DxcvuqATfcHJC89YyzFiuj9GV62R` READY. Production deployment `dpl_6FQT6JQ68gHQYg1BxrhNNMByaBs4` READY with www and apex aliases, source merge `7ec0548`; independent external live HTTP and search-engine indexing remain unverified.
- **Documentation and tests:** Publish maintained JRV Design System v1.12 and revise its version assertions; preserve all earlier history. No Peter Augustus Shopify theme, Cloudflare Worker, CartonCloud production, customer notification, order or Klaviyo change.


## 2026-11-23 - Resolve exact-commit CI regression in candidate documentation assertion

- **Observed:** PR #101 GitHub Actions run `45084151122`, commit `7e716086`, failed 1 of 199 unit tests. The test still required the old version-1.11 heading after updating the maintained guide to the v1.12 candidate. The other 198 unit tests passed; browser QA was skipped because its validation dependency failed.
- **Correction:** Keep the published PR #100 rule and v1.11 history checks, but assert the new v1.12 candidate heading rather than the superseded v1.11 heading. Update the test's inline explanation.
- **Validation:** Fresh exact-commit GitHub Actions and Vercel preview checks required. No storefront UI, runtime logic, customer data, Shopify theme or production release changed.


## 2026-11-23 - Integrate portfolio hardening safely atop released PR #100 (candidate)

- **Base:** Published production `44fb23d`; source draft PR #99 `d1b5408c`, which was 11 commits behind current main and cannot be merged wholesale. Prepare a separate integration branch, preserve the newer Shopify App Engineering route and browser assertions, original CartonCloud case study, 11 storefronts and four original project cards.
- **Changes:** Replace the WordPress mShots screenshot fallback with direct live links, preserve local WebPs and accessible screenshot frames; redesign `/shipping-integration` as a responsive diagram-led case study; introduce same-origin 1200x630 Open Graph image and Twitter card; expand mobile colour route coverage and run all browser regression suites on every pull request.
- **Code and documentation:** Update gallery, page metadata, privacy description, screenshot workflow, affected comments, `README.md`, and maintained `docs/JRV_DESIGN_SYSTEM.md` v1.12. No palette token, favicon or client images modified. All educational demonstrations retain fictional-data and evidence limitations.
- **Validation:** GitHub CI, Vercel preview, safety/SEO, rendered metadata, responsive and runtime tests **pending** on the new integration commit. Do not claim production publication until verification. No Shopify theme, customer order, Cloudflare Worker, CartonCloud system, or Klaviyo configuration changes.

## 2026-11-23 - Correct post-release palette test for published engineering heading

- **Branch / release:** `main`, after published PR #100 merge `d8d2df7` and documentation release-record commit `3e31af9`. The approved interactive showcase is live and verified on `www.jrvallite.com`.
- **Affected files:** `tests/portfolio-palette.test.mjs`, `CHANGELOG.md`. The permanent `docs/JRV_DESIGN_SYSTEM.md` v1.11 remains the current published source of truth, with no token changes.
- **Why:** Post-release source documentation correctly renamed rule 12 from `Dedicated systems engineering flagship (draft only)` to `Published systems engineering flagship`. A unit test still required the former literal text and failed, although 198 other unit tests passed and the deployed runtime logic was unchanged.
- **Fix:** Update the test to require the **published** rule, v1.11 release record and approved PR #100 merge evidence. Keep palette token checks, all UI behaviours, and source files otherwise unchanged.
- **Validation:** Exact-commit GitHub Actions and production Vercel build **pending** after this corrective commit. Do not treat failed run `45081779549` as passed. Source of deployed feature `ae4e1b2` previously passed all unit/responsive CI and production commit `d8d2df7` passed source validation.
- **No Shopify theme, Cloudflare Worker, CartonCloud, notification, customer order or marketing platform changes.**


## 2026-11-23 - Publish Shopify App Engineering, ETA metafields and Shopify email/SMS fallback

- **Release:** User approved publishing the previously reviewed Draft PR #100 to production on 23 November 2026. PR #100 is now **merged** into `main` as `d8d2df7c9a6ddaf9551a7e2d2f8c3d052b6fe287`, source commit `ae4e1b29635ef5e8d838909f1e6ab1c72480508b`. Previous entries below describe genuine historical preview/draft milestones; their status is superseded by this release.
- **Deployment:** Vercel project `developer-portfolio` production deployment `dpl_31QnTs1A9tFqJ1gxdtiGLyqTUT45` (`developer-portfolio-q6bxewjft-my-dojo.vercel.app`) reached READY from merge commit `d8d2df7`. Authenticated HTTP 200 checks on live `https://www.jrvallite.com/`, `/projects/commerce-integration-engineering`, `/cartoncloud-integration`, and `/sitemap.xml`.
- **Verified scope:** Homepage still has the eleven website previews, four original case-study cards and a distinct Systems section/link. The new page provides fictional, interactive architecture, last-mile ETA, typed Shopify order metafields, reported five-minute customer notification, Shopify email-first/SMS-if-email-absent fallback, late carrier tracking and illustrative app write-back. No real orders, customer contacts, private Worker code, secrets, CartonCloud calls, notification sends, or Shopify theme changes.
- **SEO:** The new production page renders `index, follow`, distinct title/description, and the self canonical `https://www.jrvallite.com/projects/commerce-integration-engineering`. The 23-URL production sitemap includes both the new route and original CartonCloud case study; the original canonical and URL remain unchanged. Vercel preview builds continue to use noindex and exclude the new case study. Indexability is not proof search engines have indexed the route.
- **Validation:** Exact feature-source CI including desktop/tablet/mobile browser checks passed in [run 45075036701](https://github.com/bonvallite/developer-portfolio/actions/runs/45075036701). Post-merge GitHub `main` validation passed in [run 45081426570](https://github.com/bonvallite/developer-portfolio/actions/runs/45081426570). Vercel production READY and HTTP/canonical/robots/sitemap checks succeeded. Actual live email/SMS delivery, individual customer outcomes, client endorsements and real third-party operations were **not** tested.
- **Documentation-only release follow-up:** `docs/JRV_DESIGN_SYSTEM.md` 1.11, `docs/commerce-integration-lab-2026-11-22.md`, `CHANGELOG.md`, `AGENTS.md` and affected `app/page.tsx`, `app/components/FeaturedSystemsLab.tsx`, `app/projects/commerce-integration-engineering/{page.tsx,CustomerCommunicationLab.tsx}` source comments updated to distinguish the now-published feature from historical draft notes. No runtime logic, palette tokens, SEO policy or integrations changed.
- **Future changes:** Continue reading the permanent JRV design guide, changelog, source and inline comments before editing. Preserve user-approved palette, privacy and test requirements.


## 2026-11-23 - Correct Shopify native email/SMS fallback in post-order ETA demo

- **Branch/PR:** `integration/commerce-systems-latest-main-20261122`, Draft PR #100; no merge or live `jrvallite.com` deployment.
- **Files:** `app/projects/commerce-integration-engineering/CustomerCommunicationLab.tsx`, `page.tsx`, `CodeExplorer.tsx`, `engineering-lab.css`, `app/components/FeaturedSystemsLab.tsx`, `lib/commerce-integration-demo.{mjs,d.mts}`, `tests/commerce-integration-demo.test.mjs`, `tests/commerce-integration-browser-qa.mjs`, `docs/commerce-integration-lab-2026-11-22.md`, `docs/JRV_DESIGN_SYSTEM.md`, `CHANGELOG.md`.
- **User clarification:** The store uses Shopify to send customer notifications: **when an order has an email address, use email; if no email exists but a mobile number is available, Shopify sends SMS instead**. Do not involve Klaviyo. The original demo wrongly portrayed SMS as a separately enabled, parallel channel; remove that interaction and correct all current documentation.
- **What changed:** Demo controls now select whether an order has an email address and/or a mobile number. The derived recipient route is `email`, `sms` (only when email is absent), or `none`. Two message-stage tabs show either the email or SMS automatically; email has priority when both contacts exist, and no recipient or message is assumed when both are missing. Preserve the four event stages, typed `custom.*` Shopify order metafields, five-minute *reported* ETA notice and later fulfilment/tracking. New code explorer explicitly models this Shopify routing rather than a separate SMS provider.
- **Accuracy boundaries:** Worker source verifies ETA calculation, typed Shopify metafield writes and later fulfilment/tracking update API calls. The merchant identifies Shopify's notification channel fallback. The exact five-minute notification configuration, template, opt-in and actual delivery receipts remain uninspected; do not claim the Worker itself sends SMS or email or that Shopify delivered a notification. No external messaging system is connected or called.
- **Testing:** Replaced unit and real-browser selectors to assert email priority, SMS-only-when-no-email, no contact destination, missing tracking, failed ETA persistence and the original source-safe code demo. New exact-head CI and Vercel preview verification **pending**; previous successful runs certify earlier code only.
- **UI/accessibility:** Existing JRV Obsidian/Teal/Ember palette, responsive timeline, email and SMS mock-ups preserved. Added scoped status styling with live channel-selection feedback; no root token, icon, gallery, sitemap or SEO policy change.
- **Release:** Draft-only; no Shopify theme, Worker, fulfilment, order, Shopify notification settings, SMS, Klaviyo or production website was changed.


## 2026-11-22 - Fix ambiguous SMS browser selector in new notification demo

- **Branch:** `integration/commerce-systems-latest-main-20261122`, Draft PR #100; published `main` and `jrvallite.com` unchanged.
- **Affected files:** `tests/commerce-integration-browser-qa.mjs`, `docs/commerce-integration-lab-2026-11-22.md`, `CHANGELOG.md`.
- **Why:** The first exact-head CI for source `565b75b` passed all source, public-safety, JavaScript unit, Python, TypeScript, Next.js, and rendered SEO checks. The browser suite failed specifically at the SMS tab interaction because the role selector `getByRole('button',{name:'SMS'})` matched both the SMS tab and a timeline step whose accessible name mentioned SMS. The GitHub Actions log reports a Playwright strict-mode ambiguity, not a failed app operation.
- **Change:** Use an exact accessible name for the SMS tab (`name:'SMS', exact:true`) and document this regression rule inline. No customer communication logic, visual styling, Shopify notification, production Worker or external API behaviour changed.
- **Validation:** Corrected source commit `aecd1ff527e5f92edf77e3a15b4a90fdbbc8621e` passed both GitHub Actions validation and browser QA jobs in [run 45029976900](https://github.com/bonvallite/developer-portfolio/actions/runs/45029976900). The 1440px desktop, 768px tablet and 390px mobile engineering-lab interactions completed, including ETA save and failure gates, reported five-minute notice, SMS tab, shipping confirmation and missing tracking. Screenshot artefact `14757561997` was downloaded; visually inspected desktop and mobile full-page captures and close-up new sections. The earlier `565b75b` browser runs remain correctly recorded as failed due to the non-exact selector.
- **Release:** Draft only, no production merge.


## 2026-11-22 - Showcase post-order ETA email, SMS and later shipping confirmation (draft only)

- **Repository / branch:** `bonvallite/developer-portfolio`, `integration/commerce-systems-latest-main-20261122`, Draft PR #100; `main` and `jrvallite.com` unchanged. No Peter Augustus Shopify theme, Cloudflare Worker or Shopify notification configuration edited.
- **Affected files:** New `app/projects/commerce-integration-engineering/CustomerCommunicationLab.tsx`; updated `app/projects/commerce-integration-engineering/{page.tsx,engineering-lab.css,CodeExplorer.tsx}`, `app/components/FeaturedSystemsLab.tsx`, `lib/commerce-integration-demo.{mjs,d.mts}`, `tests/commerce-integration-{demo.test,browser-qa}.mjs`, `docs/commerce-integration-lab-2026-11-22.md`, `docs/JRV_DESIGN_SYSTEM.md`, and `CHANGELOG.md`.
- **Why:** The earlier lab represented carrier callbacks and Shopify tracking notification decisions but omitted the customer-facing path after an order is paid: the Worker calculates a destination ETA, stores it in the Shopify order, and the merchant reports a five-minute email/SMS communication before carrier tracking is available.
- **Verified implementation boundary:** From inspected private `worker.js`: `orders/create` route reads order timestamp and destination, calculates an ETA, and uses app-authorised Shopify `metafieldsSet` to write typed `custom.estimated_delivery_date`, `custom.estimated_delivery_date_iso`, `custom.delivery_day_name`, `custom.delivery_zone`, `custom.delivery_postcode`, `custom.delivery_breakdown` and related fields. Fulfilment and later CartonCloud callbacks use separate REST/GraphQL paths; `fulfillmentTrackingInfoUpdate` may request a **native Shopify notification**. These are order metafields, not separate Shopify metaobjects. The Worker does **not** implement or prove the five-minute timer, a delivered email, an SMS provider, opt-in or message receipt.
- **Experience added:** Four selectable stages (order-created, metafield save, reported five-minute ETA notice, later fulfilment/tracking), fictional order and zone controls, typed order data inspector, distinct ETA email / shipping email / SMS visual previews, a missing-tracking option and a failed-ETA-write guard. The shipping email uses a sanitised version of the owner-provided customer-facing example without copying actual order identifiers, postcode, tracking number, contact details or assets.
- **Documentation and SEO:** Updated component-level comments, scoped CSS notes, source code-explorer explanations, project description and maintained JRV guide v1.9. Kept separate self canonical and environment-aware preview noindex/indexable-on-approved-publication behaviour; no new route, favicon, palette tokens or external requests.
- **Validation:** Added pure JS assertions and Chromium desktop/tablet/mobile tests for stage transitions, email/SMS timing semantics, no premature tracking, and failed metafield writes. Full exact-head CI, screenshots and Vercel preview verification **pending** until the new commit runs. Do not reuse earlier green commit as proof.
- **Release gate:** PR remains draft, unmerged; future production release needs explicit owner approval and source verification of actual Shopify notification template, store-side delay and SMS integration before presenting those as independently confirmed delivery behaviour.


## 2026-11-22 - Stage production SEO for custom Shopify app case study (draft only)

- **Branch and release:** `integration/commerce-systems-latest-main-20261122`, Draft PR #100; published `main` and `jrvallite.com` untouched. Existing `/cartoncloud-integration` remains published, indexable, independently canonicalised and linked; no redirect.
- **Files:** `app/projects/commerce-integration-engineering/page.tsx`, `app/sitemap.ts`, `scripts/check-seo-publication.mjs`, `tests/seo-rendered-metadata.mjs`, `docs/commerce-integration-lab-2026-11-22.md`, `docs/JRV_DESIGN_SYSTEM.md`, and `CHANGELOG.md`.
- **Purpose:** Distinguish the new interactive **custom Shopify app / Cloudflare Workers engineering** case study from the original **Shopify–CartonCloud integration** story. Stage a concise 51-character base title (plus site suffix), an honest 141-character metadata description, self canonical, matching Open Graph and separate sitemap listing on an eventual approved production build.
- **Preview protection:** `VERCEL_ENV === 'preview'` makes the new page `noindex,nofollow` and **omits the route from the preview sitemap**. The locally built production-equivalent candidate includes the route and allows indexing only when actually published. Platform preview protection remains an additional defence, not the sole mechanism.
- **Tests added:** Source guards verify per-environment indexing, canonical alignment, preservation of the older integration route; rendered Next.js tests verify distinct page titles/descriptions, explicit indexable metadata, both self canonicals/OG URLs, both sitemap entries in production-equivalent local build, and existing 11-gallery/four-card coverage.
- **Visual identity:** No CSS, logo, site palette or homepage layout changes. Maintained JRV design guide v1.8 clarifies the preview-versus-production route-policy exception; previous 1.7 remains historical.
- **Validation verified:** Exact SEO source commit `8634961303c29fe3c9ce3019c2b04b304a8a409d` passed both GitHub Actions runs [45028014444](https://github.com/bonvallite/developer-portfolio/actions/runs/45028014444) (push) and [45028021908](https://github.com/bonvallite/developer-portfolio/actions/runs/45028021908) (PR), including Node/Python, public safety, TypeScript, Next.js, local rendered metadata/sitemap, and Chrome desktop/tablet/mobile QA. Vercel preview `developer-portfolio-o9ihlf03r-my-dojo.vercel.app` is READY; authenticated HTTP checks confirmed `noindex,nofollow`, `x-robots-tag:noindex`, correct canonical/OG URL, original case study HTTP 200, and preview sitemap with 22 entries excluding the new route. **Production remains unchanged** until an explicitly authorised merge.
- **Rollback gate:** Before any release, confirm current main has not advanced, PR is clean, tests pass, and both case-study pages provide different user value. Restoring `noindex` and removing the new sitemap route is a small reversible source change if publication is deferred.


## 2026-11-22 - Reconcile Shopify systems lab with published 11-site portfolio (draft integration)

- **Source and branch:** Current published `main` at `90ea2d30ba0470828b451cb76fd8595df060e06b`; new preview-only `integration/commerce-systems-latest-main-20261122`. Existing draft PR #98 remains separate, unmerged, and non-mergeable due to mainline divergence. Do not modify `main` or the production Vercel domain without further approval.
- **New standalone route:** `app/projects/commerce-integration-engineering/{page.tsx,SystemsLab.tsx,CodeExplorer.tsx,AdvancedLabs.tsx,engineering-lab.css}`; `lib/commerce-integration-demo.{mjs,d.mts}`; `tests/commerce-integration-{demo.test,browser-qa}.mjs`; and `docs/commerce-integration-lab-2026-11-22.md`. Public-safe fiction only, no real API calls or client information.
- **New homepage flagship:** `app/components/FeaturedSystemsLab.tsx`, `app/components/featured-systems-lab.css`; integrate under `app/page.tsx` **after** the already-published 11-site desktop/mobile gallery and **before** Expertise. Add concise Systems navigation links and a footer link. The original four selected-work cards, current gallery and original CartonCloud case study remain.
- **Reconciled checks:** Retain latest-main `.github/workflows/portfolio-ci.yml` and existing test suites while adding candidate-branch CI and the dedicated commerce-lab desktop/tablet/mobile browser step. Extend `tests/homepage-browser-qa.mjs`, `tests/seo-rendered-metadata.mjs` and `tests/portfolio-palette.test.mjs` to verify the 11-site gallery, all four original projects, separate system diagram, two case-study CTAs, draft `noindex` and sitemap exclusion.
- **Palette and documentation:** The permanent `docs/JRV_DESIGN_SYSTEM.md` v1.7 draft entry describes the new route and canonical CSS-token reuse (Obsidian `#0B1419`, Electric Teal `#38C7BC`, Ember `#F28C52`) with responsive/reduced-motion requirements. Update the `AGENTS.md` release rule to reflect that PR #96 is already published, not still draft. Retain source comments and prior history.
- **Why:** The original feature branch was 19 commits behind `main`; copying its old homepage/workflow would have overwritten published design and 11-storefront gallery enhancements. A fresh exact-main integration candidate avoids those conflicts.
- **Validation:** Exact application integration commit `afee9c51822c9ac22fad32f7785e9f827403471c` passed GitHub Actions [run 45026760172](https://github.com/bonvallite/developer-portfolio/actions/runs/45026760172): SEO/privacy and publication safety, Node/Python, TypeScript, production build, rendered metadata/sitemap, homepage 11-site/gallery tests, all current flagship browser suites, the new engineering-lab desktop/tablet/mobile interactions, local synthetic performance and palette QA. Screenshot artefacts (including homepage wide/mobile and engineering desktop/mobile) were generated and reviewed; no obvious layout/brand regression found. Vercel preview `developer-portfolio-9u0010ugi-my-dojo.vercel.app` READY. Release **still draft**.
- **SEO/release boundary:** New route remains `noindex,nofollow` and excluded from the sitemap, with self-canonical. Existing `/cartoncloud-integration` stays published and indexable. No retirement, redirect, third-party integration change, Shopify theme change or production publication in this commit.


## 2026-11-22 - Publish cinematic portfolio, 11-site gallery and maintained JRV palette

- **Release:** Owner authorised the final release review; integrated PR #96 merged into `main` as `2c95f43c`, publishing to `www.jrvallite.com` and `jrvallite.com`. Vercel production deployment `dpl_2MmaXk9YgwnKr5dVAxQS8e5henky` reported READY with both custom-domain aliases assigned.
- **Scope:** All 11 live storefront references and 21 dated optimised homepage captures, selected desktop/mobile gallery, existing direct-homepage links, four cinematic engineering case studies, and canonical JRV Obsidian `#0B1419`, Electric Teal `#38C7BC`, Ember `#F28C52` palette. Excluded the incomplete Axlrodd desktop image.
- **Validation:** Final source commit `9b68f13b` passed GitHub Actions `44997913434`, including build, type, public-safety and desktop/mobile browser checks. Production merge `2c95f43c` compiled successfully in Vercel; the deployment was READY and the custom domains assigned. No independent HTTP fetch through this assistant's environment was available.
- **Publication limitations:** Public screenshot rights beyond owner acceptance, external GTM/Clarity account configurations, field performance, historic document copies and spoken screen-reader interaction were not independently certified. The production site had existing consent-gated GTM/Clarity logic before this PR; the release did not introduce the vendors.
- **Post-release documentation:** Updated `docs/JRV_DESIGN_SYSTEM.md` to v1.6, `docs/portfolio-release-candidate-2026-11-22.md` and this changelog to reflect publication; no runtime code, inline behaviour, screenshot assets, tokens or live Shopify themes were changed by this documentation commit. Older draft changelog entries remain as dated snapshots.

## 2026-11-22 - Complete draft homepage visual review and correct gallery provenance wording

- **Repository and release:** `bonvallite/developer-portfolio`, draft PR #96, branch `integration/2026-11-22-cinematic-release`; production `main` remains unchanged.
- **Files:** `app/page.tsx`, `app/data/storefronts.ts`, `tests/cinematic-home.test.mjs`, `docs/JRV_DESIGN_SYSTEM.md` (v1.5), `docs/portfolio-release-candidate-2026-11-22.md` and `CHANGELOG.md`.
- **Why:** User-facing copy and the store registry comment incorrectly implied preview images came only from an external thumbnail service. The draft actually prioritises 21 locally hosted, checksum-verified 19 November 2026 WebP captures with remote-thumbnail and live-site fallbacks.
- **What changed:** Corrected dated screenshot disclosures and inline comments, added a source regression, and recorded visual review. No changes to portfolio palette tokens, screenshot pixels, external sites, gallery behaviour, tracking, Shopify themes, or live Vercel deployment.
- **Validation before the copy change:** CI run `44995892908` passed at `d5b9b936`; inspected its 1366px desktop and 390px mobile homepage screenshots for the 11-site index and Peter Augustus preview pair, and the four flagship desktop/mobile project palette captures. CI screenshots do not establish image publication rights or production performance. **The new exact-head CI and preview must still pass.**
- **Release gate:** Draft only; client-screenshot rights/attribution, optional analytics configuration, final accessibility/privacy review, and explicit owner approval are outstanding.

## 2026-11-22 - Verify imported website previews, lock project palettes and remove temporary write workflow

- **Repository/branch:** `bonvallite/developer-portfolio`, `integration/2026-11-22-cinematic-release`, draft PR #96. No Shopify theme change or production publication.
- **Assets imported:** GitHub Actions `44995532587` completed successfully and created asset commit `4a0d040b` from public capture run `44490966868`. The tree now has 21 optimised desktop/mobile WebP previews (about 285 KB combined with manifest) and `public/portfolio/storefronts/capture-provenance.json`. The captured Axlrodd desktop screen was incomplete and remains excluded.
- **Files affected by cleanup:** Removed `.github/workflows/import-storefront-captures.yml` (temporary `contents:write` privilege). Updated `tests/cinematic-home.test.mjs`, `tests/portfolio-palette.test.mjs`, `app/experience/StorefrontShowcase.tsx`, `README.md`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/STOREFRONT_CAPTURE_WORKFLOW.md`, `docs/portfolio-release-candidate-2026-11-22.md`, and `CHANGELOG.md`.
- **Why:** Preserve real homepage previews with known provenance while leaving no elevated-write importer in the portfolio release. Prevent future changes silently deleting/corrupting the screenshot archive or dropping the JRV Obsidian `#0B1419`, Teal `#38C7BC`, Ember `#F28C52` palette from any of the four flagship projects.
- **Inline documentation:** Updated the gallery source comments and dated-capture text, living design-system file map/history (v1.4), README, screenshot workflow and release record. Old entries remain as historical records.
- **Validation:** Verified GitHub importer success and 22 expected repo entries (21 WebP + provenance), provenance source run and SHA-256 file values, exclusion of invalid Axlrodd desktop, and Vercel exact image responses: Peter Augustus/Eve Curls/Tronus return `200 image/webp`, the excluded image `404` as expected. Added source regression to verify all 21 image byte hashes and no temporary workflow, plus canonical project colour assertions. New exact-head GitHub CI, responsive screenshots, Vercel preview and external screenshot publication-rights review remain required before a production release.
- **Publication scope:** PR #96 remains draft; current `main` retains the published original-résumé PDF retirement. No portfolio release is authorised by this cleanup.

## 2026-11-22 - Stage provenance-checked local website screenshots with safe fallbacks

- **Repository/branch:** `bonvallite/developer-portfolio`, draft `integration/2026-11-22-cinematic-release`, PR #96. No production publication or Shopify theme edit.
- **Files:** `app/data/storefronts.ts`, `app/experience/StorefrontPreview.tsx`, `scripts/optimise-storefront-captures.py` (new), `.github/workflows/import-storefront-captures.yml` (new, temporary), `tests/cinematic-home.test.mjs`, `README.md`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/STOREFRONT_CAPTURE_WORKFLOW.md`, `docs/portfolio-release-candidate-2026-11-22.md` and `CHANGELOG.md`.
- **Why:** Third-party WordPress mShots can return placeholders, stale previews or blocked responses. Prefer genuine compressed local screenshot assets from the already inspected 19 Nov GitHub Actions archive and retain fallback behaviour for missing images.
- **Behaviour:** Derive approved filenames from the single 11-site registry; prefer local WebP, downgrade once to WordPress mShots on failure, then display the direct live-site link. The incomplete Axlrodd desktop capture is not used. No fabricated screenshots, new tracking, personalised code, Shopify API calls or additional font downloads.
- **Controlled asset staging:** A temporary scoped workflow runs only when its file is introduced/updated on the draft integration branch, downloads pinned run `44490966868`, validates manifest, dates, store identities, PNG signatures and sizes, compresses 21 images, and tries to commit only `public/portfolio/storefronts/` without force-push. It must be removed after review; do not retain a permanent contents-write workflow in the public release.
- **Documentation:** Updated relevant source comments, living design-system version 1.4 and history, README, screenshot workflow and release gates. Keep published files out of production until external rights and visual review are approved.
- **Validation:** Verified the original archived 22 successful site captures and two retired-site failures, selected acceptable imagery from a contact sheet, excluded near-empty desktop state, and prepared runtime/source checks for local-to-remote-to-live fallbacks. Import job, exact-head GitHub CI and preview asset responses remain pending.
- **Release:** PR #96 remains draft; existing original-résumé privacy retirement and main are unchanged.

## 2026-11-22 - Restore the 11-site storefront homepage gallery and unify project framing

- **Repo and branch:** `bonvallite/developer-portfolio`, `integration/2026-11-22-cinematic-release`, draft PR #96. No Shopify theme or production edit.
- **Files:** `app/data/storefronts.ts` (new), `app/page.tsx`, `app/experience/page.tsx`, `app/cinematic-home.css`, `app/globals.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `tests/portfolio-palette.test.mjs`, `README.md`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/STOREFRONT_CAPTURE_WORKFLOW.md`, `docs/portfolio-release-candidate-2026-11-22.md` and `CHANGELOG.md`.
- **Problem and result:** The cinematic rebuild prioritised four engineering demonstrations but no longer showed the list of published websites and their homepage previews on the homepage. Restored an interactive 11-site desktop/mobile gallery and all 11 direct website links after selected work, with a new primary-navigation shortcut. The experience page still has Peter Augustus' dedicated custom-homepage case study and the other ten references; the retired Skull Seeker website remains excluded.
- **Visual and source documentation:** Reused the existing accessible StorefrontShowcase and lazy screenshot component with live-site fallback. Updated gallery surfaces, older experience cards and legacy flow-page background to the documented Obsidian/Teal/Ember palette; all flagship project demos remain in the established colour system. Updated CSS/JSX comments, the living design system (version 1.3 and dated history), README, capture provenance, and release note. Preserved the existing palette hex values.
- **Capture provenance and limits:** Recovered run `44490966868` archive (22 successful images for 11 active stores). A visual contact-sheet check found actual desktop/mobile homepages but also timed promotions, overlays and an incomplete loading view. These snapshots are **not** claimed as publication-approved static assets or independent authorship/attribution evidence; the public gallery continues using cached mShots thumbnails and explicit fallbacks.
- **Validation:** Audited the exact branch source and original gallery, all 11 approved names/links, capture manifest, existing theme CSS, responsive homepage tests and current design-system rules. Added checks for shared site registry, gallery access, 11 linked homepages, source capture parity, selected preview frames, navigation and responsive/colour behaviour. Exact-head GitHub Actions, Vercel preview and manual mobile/desktop review must still pass before release.
- **Release gate:** Keep PR #96 draft. Do not erase published résumé privacy hotfix, misstate SEO/CRO results or introduce client code. Publication rights, third-party thumbnail reliability and GTM/Clarity audit remain open.

## 2026-11-22 - Put distinct Shopify client and hiring routes on the homepage first screen

- **Repository and branch:** `bonvallite/developer-portfolio`, draft PR #96 at `integration/2026-11-22-cinematic-release`. No changes to the Peter Augustus Shopify theme or live portfolio.
- **Files:** `app/page.tsx`, `app/cinematic-home.css`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/portfolio-release-candidate-2026-11-22.md`, and `CHANGELOG.md`.
- **What/why:** The first-screen introduction explained Shopify engineering but its generic proof badges did not help two important audiences quickly choose a relevant next action. Clarified the storefront/operations remit and named Liquid/JavaScript, B2B, Python and Cloudflare. Replaced three generic noninteractive badges with two accessible direct paths to existing contact and professional experience destinations, while preserving the working project studio, selected work and résumé buttons.
- **Inline/documentation:** Updated homepage and route CSS comments, source/browser test headers, and the maintained design guide to version 1.2 with the distinct first-screen journeys documented in its decision history. All canonical colour tokens remain unchanged; the route styles reuse existing JRV tokens and colours.
- **Privacy, SEO and evidence:** No visitor input, new lead form, event beacon, external imagery, private source, fabricated results, structured-data change, or additional analytics. All existing fictional-demo disclosures and technical evidence remain. Original résumé retirement is preserved.
- **Validation:** Reviewed the original hero, site-wide CTA and consent rules, four-viewport homepage QA, existing source guards, design guide and release history. Added source checks and four-viewport tests for first-screen client/hiring links, destinations, keyboard/touch reach and layout overflow. A new exact-commit CI run, Vercel preview and screenshot inspection remain required before marking visual QA complete.
- **Release:** Draft/unmerged, no production push or deployment promotion.

## 2026-11-22 - Fix escaped source assertions in conversion-ending regression

- **Repository and branch:** `bonvallite/developer-portfolio`, draft `integration/2026-11-22-cinematic-release`, PR #96. No production or Shopify theme changes.
- **Files:** `tests/spend-save-presentation.test.mjs`, `CHANGELOG.md`.
- **Change and reason:** The just-added source assertions used over-escaped regular expressions. Replace only those assertions with exact-string checks for the three engineering boundaries, fixed mailto and hiring links, disclosure, absence of forms/network calls, and scoped responsive CTA styles. Leave original reward/Flow tests intact.
- **Validation:** Reviewed the exact committed test source and checked test structure and expected strings; an exact-commit GitHub run must pass before reporting the feature as validated. No runtime or CSS changes were made.
- **Release:** Draft only; published résumé privacy hotfix and production remain unchanged.

## 2026-11-22 - Give the Spend & Save engineering story a clear conversion ending

- **Repository/branch:** `bonvallite/developer-portfolio`, `integration/2026-11-22-cinematic-release`, draft PR #96. Not a Shopify theme change and no production publication.
- **Files:** `app/projects/spend-and-save/page.tsx`, `app/projects/spend-and-save/spend-save-visual.css`, `tests/spend-save-presentation.test.mjs`, `tests/spend-save-visual-browser-qa.mjs`, `docs/JRV_DESIGN_SYSTEM.md`, `docs/portfolio-release-candidate-2026-11-22.md`, and `CHANGELOG.md`.
- **What and why:** The original case study taught cart reward progression, metaobject rules, post-checkout Shopify Flow and a hypothetical AOV calculation, but ended with only a generic email link. Added a three-boundary summary and two distinct contact/hiring paths to help technical readers understand how the skill applies to a real role or Shopify project. Primary uses a fixed-subject mailto and secondary links to existing `/experience`. The footer returns to homepage contact choices.
- **Visual and inline documentation:** Added route-scoped two-column Ember/Teal layout, single-column tablet/mobile adaptation, minimum 48px calls to action, existing focus behaviour and reduced-motion respect. Updated JSX/CSS/test comments. Updated living design-system guidance to version 1.1 and appended its dated history; no changes to canonical colour tokens.
- **Security and evidence:** Fictional prices and modelled uplift remain clearly disclosed. No customer information, client credentials, form submission, extra tracking, app API requests, fulfilment edits or changes to actual order/email behaviour. Preserved previously approved original-résumé retirement.
- **Validation:** Reviewed current source comments, reward rules and step-gating tests, the existing 1440px/tablet/390px Playwright flow, the maintained design guide and the exact integration branch head. Added assertions for the closing message, separate project/hiring links, no lead form, touch targets and responsive overflow. Fresh GitHub CI and preview inspection must pass on the new commit before calling visual QA complete.
- **Release boundary:** PR #96 remains draft and unmerged, and production stays unchanged. Wider GTM/Clarity, source-publication and assistive-technology checks remain open.

## 2026-11-22 - Establish the permanent JRV design-system document and update contract

- **Repository/branch:** `bonvallite/developer-portfolio`, draft `integration/2026-11-22-cinematic-release` (PR #96). No production release or Shopify theme changes.
- **New files:** `docs/JRV_DESIGN_SYSTEM.md` (living, maintained reference for ten `--jrv-*` palette tokens, visual roles, scoped exceptions, file ownership, update process and dated decision history); `AGENTS.md` (future contributor/code assistant instructions).
- **Updated files:** `README.md`, `CONTRIBUTING.md`, `ENGINEERING_STANDARDS.md`, `.github/pull_request_template.md`, `app/globals.css`, `docs/jrv-brand-palette-2026-11-22.md`, `tests/portfolio-palette.test.mjs`, and `CHANGELOG.md`.
- **What/why:** Make brand colours discoverable and consistently maintained in future portfolio changes instead of relying on a dated November release note. The runtime CSS tokens remain authoritative for rendering; a permanent human reference now lists matching HEX values and describes when and how future changes must update the guide, inline comments, project changelog, browser QA and PR checklist.
- **Inline and written documentation:** Updated `app/globals.css` header to name the maintained source and ownership. Kept historical palette snapshot as evidence and linked its living successor. Added links and change-control requirements to contributor/engineering/PR instructions; no page design, résumé binaries, consent rules or runtime behaviour were changed.
- **Validation performed:** Read existing dated palette guide, all ten `:root` CSS tokens, active palette tests, README, engineering/contribution standards, PR template and release status. Checked all ten documented HEX codes against the existing runtime declarations, added unit tests to compare the complete token table with `app/globals.css`, and required documentation links in all contributor entry points. An exact-commit GitHub Actions run and preview check are required after commit; automated tests cannot certify the prose or contrast.
- **Release boundary:** The design guide and process changes remain on draft PR #96, pending the broader portfolio release approval; published `main` and the original-résumé retirement stay untouched.

## 2026-11-22 - Recognise the JRV hover shade in mobile-colour browser QA

- **Repository/branch:** `bonvallite/developer-portfolio`, draft PR #96 `integration/2026-11-22-cinematic-release`, no Shopify theme or production edits.
- **Files:** `tests/portfolio-palette-browser-qa.mjs`, `docs/jrv-brand-palette-2026-11-22.md`, and `CHANGELOG.md`.
- **What and why:** The first exact-head palette CI run passed standard validation and all 19 desktop routes, then its mobile Shopify CRO CTA assertion received `rgb(255,181,139)` instead of default Ember `rgb(242,140,82)`. The existing service CSS intentionally uses `#FFB58B` on hover; Chromium's mouse can overlap the CTA even at phone viewport width. Accept documented default/hover Ember variants (including homepage `#FFAB79`) while still rejecting arbitrary colours.
- **Inline documentation and validation:** Added nearby test comments and updated palette guide to distinguish default from pointer-hover state. Reviewed the current CSS declarations for service/homepage/CSS Lab, GitHub Actions exact failing line, and preserved no-tracking, overflow, H1 and screenshot tests. A fresh exact-commit GitHub run and Vercel preview remain required to confirm all 19 routes on desktop and mobile.
- **Release:** PR remains draft and unmerged; main and the retired original résumé stay unchanged.

## 2026-11-22 - Unify JRV site-wide palette and preserve the released résumé hotfix

- **Repository/branch:** `bonvallite/developer-portfolio`, draft PR #96 at `integration/2026-11-22-cinematic-release`. Reconciled with `main` `ecf8e5ad05fd2a9186b9b01111ffc1df28bb0ae9` as the second merge parent; no live portfolio colour change yet.
- **Presentation files:** `app/globals.css`, `app/cinematic-home.css`, `app/components/cinematic-service.css`, `app/data-extraction-automation/page.tsx`, `app/data-extraction-automation/visual-demo.css`, `app/css-lab/css-lab.module.css`, `app/b2b-demo/page.tsx`, `app/python-automation/page.tsx`, `app/privacy/page.tsx`, `app/projects/spend-and-save/spend-save-base.css`, `app/b2b-modernisation/cinematic.css`, `app/b2b-modernisation/b2b-showcase.css`, `app/resume/resume.css`, `app/resume/resume-export.ts`, `app/editorial-homepage-demo/demo.module.css`, `public/portfolio/eve-curls-markets.svg`, `app/icon.svg`.
- **Tests/documentation:** Added `tests/portfolio-palette.test.mjs`, `tests/portfolio-palette-browser-qa.mjs`, and `docs/jrv-brand-palette-2026-11-22.md`. Updated `.github/workflows/portfolio-ci.yml`, `README.md`, `docs/portfolio-release-candidate-2026-11-22.md` and this changelog.
- **Changes:** Replace previous gold/bronze on older site routes, diagrams and components with shared obsidian `#0B1419`, electric teal `#38C7BC`, ember `#F28C52`, accessible cool light text and deep-teal surfaces. The lightweight editorial demo remains light; ATS/Classic retain their separate printable layouts and readable dark-teal elements. No fictional values, business logic, consent, routing or operational secrets changed.
- **Favicon:** Recoloured only the indexed PNG palette of the approved 64×64 JRV favicon; CRC checks passed, IDAT pixels and tRNS alpha were byte-identical. Preserved the existing JRV monogram and transparent corners.
- **Documentation:** Updated relevant CSS and source comments, public README current/historical notes and the design guide, keeping dated historical records accurate.
- **Validation:** Audited legacy theme colour sources, normalised presentation values, checked icon format/palette CRC, retained prior client-only simulations, added Node palette and 19-route desktop/mobile browser assertions and CI screenshot artefacts. Full fresh GitHub CI, responsive screenshots and Vercel final preview must pass before declaring the visual change ready.
- **Release controls:** Live legacy résumé retirement from PR #97 is retained and cannot be undone through this draft. Do not merge or publish PR #96 before consent vendor, accessibility and external rights reviews.

## 2026-11-22 - Owner-approved production hotfix: retire original résumé PDF only

- **Repository and branch:** `bonvallite/developer-portfolio`, `hotfix/2026-11-22-retire-original-resume`, derived from `main` `ac519c363bb303249adc911d0600679857df4a8d`. This narrow hotfix is separate from draft integrated portfolio PR #96 and does not include its feature changes.
- **Affected files:** Remove `public/JRV-Resume.pdf` and `backups/resumes/JRV-Resume-2026-Original.pdf` (both historic blob `a7d4648238f748f625004890bb8aac4b5443915b`). Update `next.config.ts`, `README.md`, `scripts/check-seo-publication.mjs`, `tests/seo-rendered-metadata.mjs` and `CHANGELOG.md`.
- **What and why:** The owner explicitly approved retiring the older original PDF from the public website and current Git branch while retaining ATS-Friendly and Classic online/PDF/Word versions. Make `/JRV-Resume.pdf` redirect permanently to `/resume` to preserve old bookmarks without serving the older contact information.
- **Inline documentation:** Added Next.js route comments; clarified README current/public scope; added source and rendered redirect tests. Preserved existing history and source conventions.
- **Validation:** Reviewed both original binary path SHA values in GitHub directory metadata and confirmed the production main base. This hotfix uses the exact inspected redirect/README/source-guard changes with a main-compatible rendered regression, leaving the current generated résumé code untouched. GitHub CI, Vercel preview and final production verification must be completed on the hotfix commit before marking the live website updated.
- **Limitations:** Deleting files from new/current main commits does not erase earlier public Git history, backup branches, old Vercel deployments, search caches or downloaded copies. ATS and Classic still contain explicitly published personal details and are noindex, not private. This is not a Shopify theme change or an approval to release the pending full portfolio redesign.

## 2026-11-22 - Retire original résumé PDF from current draft on owner's approval

- **Target:** `bonvallite/developer-portfolio`, `integration/2026-11-22-cinematic-release`, draft PR #96. Production main and Shopify themes unchanged.
- **Affected files:** Delete `public/JRV-Resume.pdf` and `backups/resumes/JRV-Resume-2026-Original.pdf`. Update `next.config.ts`, `README.md`, `scripts/check-seo-publication.mjs`, `tests/seo-rendered-metadata.mjs`, `docs/portfolio-release-candidate-2026-11-22.md`, and `CHANGELOG.md`.
- **What and why:** With explicit owner approval, remove both copies of the older original 2026 PDF (matching blob `a7d4648238f748f625004890bb8aac4b5443915b`) from the current draft Git tree because it may expose obsolete contact information. Redirect existing `/JRV-Resume.pdf` bookmarks permanently to the `/resume` chooser rather than returning the original document. Preserve ATS-Friendly and Classic HTML, PDF and Word alternatives.
- **Documentation:** Add Next.js redirect comment, replace outdated current-status README guidance while retaining dated historical context, expand source/rendered SEO tests and release-review notes.
- **Validation:** Checked both legacy file paths and identical blob hashes using the GitHub directory metadata, verified exact draft branch head and maintained approved résumé paths. Added source checks for binary absence and configured redirect, and HTTP GET/HEAD checks that the old path redirects to the chooser while both new options stay linked. Fresh GitHub CI and Vercel preview are required before a release claim.
- **Limitations:** This does **not** erase old Git objects, backup branches, previous deployments, caches or downloads. Live `jrvallite.com` remains unchanged until a separately approved production release. Optional GTM/Clarity settings remain a separate decision.
- **Release boundary:** Do not merge or publish PR #96 without final approval; do not touch private backups or unrelated source files.

## 2026-11-22 - Harden generated résumé caches and test public crawler controls

- **Target:** `bonvallite/developer-portfolio`, draft `integration/2026-11-22-cinematic-release` PR #96; Shopify theme and production untouched.
- **Affected files:** `app/resume/[design]/[format]/route.ts`, `tests/seo-rendered-metadata.mjs`, `docs/portfolio-release-candidate-2026-11-22.md`, and `CHANGELOG.md`.
- **Change:** Keep both ATS and Classic résumé formats and legacy compatibility path available, but avoid shared/browser caching of dynamically generated PDF and Word files by returning `Cache-Control: private, no-store`. Align handler robots directives with noindex/nofollow/noarchive. Expand local rendered-SEO regression to inspect HTTP response headers and download format metadata, preserving indexability of the homepage and case studies and noindex for résumé routes and attachments.
- **Reason:** The generated downloads contain explicitly public contact details but previously permitted public caching for 3600 seconds. Preview deployments are broadly noindex for platform reasons, so local app-level tests are required to catch incorrect production SEO rules.
- **Documentation:** Updated route handler's explanatory comments, rendered test comments and release guide; preserved historic README and binary documents.
- **Validation:** Audited exact branch's route handler, Next.js headers, sitemap, robots, rendered SEO test, and fetched actual Vercel preview HTTP headers. Confirmed public and backed-up legacy files have identical Git blob hashes. Applied checked patches only to four text files. Fresh GitHub Actions source/build/rendered tests and the final-commit preview must pass; owner approval is still needed before removing any historic résumé assets or changing vendor analytics.
- **Release boundary:** PR #96 remains draft and unmerged; no production alias changes. `noindex` and cache controls are discoverability/storage signals, not access restrictions.

## 2026-11-22 - Move Spend & Save baseline CSS out of client page for stable first paint

- **Repository and branch:** `bonvallite/developer-portfolio`, draft `integration/2026-11-22-cinematic-release` PR #96. No Shopify theme edits or production deployment.
- **Files:** `app/projects/spend-and-save/page.tsx`, new `app/projects/spend-and-save/spend-save-base.css`, `app/projects/spend-and-save/spend-save-visual.css`, new `tests/spend-save-css-loading.test.mjs`, `docs/portfolio-release-candidate-2026-11-22.md`, and `CHANGELOG.md`.
- **What and why:** Synthetic Chromium layout-shift readings flagged Spend & Save (desktop 0.5883, phone 0.2308). A long globally applied layout stylesheet was previously rendered after the content inside a client component. Move its exact declarations to a static, earlier CSS import and retain the existing JRV visual overrides. This aims to prevent late baseline-style application and improve first-paint stability without touching the reward logic.
- **Inline documentation:** Updated component header and import note, baseline CSS header, visual override comments, and source regression tests. The release guide records the measured baseline and caveats.
- **Validation:** Inspected the original page JSX, inline CSS block, route visual styles, reward/Flow test coverage and exact integration branch head. Preserved the complete baseline CSS verbatim and verified there was no dynamic interpolation; added assertions for import order, no legacy global JSX style block and unchanged simulated reward steps. Fresh Next build, GitHub browser QA, and synthetic desktop/mobile layout-shift comparison are required before declaring a fix.
- **Release:** Draft PR only, no production merge/alias. Real-user CLS, code rights, public résumé/analytics decisions and a manual assistive-technology check are still outstanding.

## 2026-11-22 - Add reproducible local navigation report and disclose publication gates

- **Repository and branch:** `bonvallite/developer-portfolio`, `integration/2026-11-22-cinematic-release`, draft PR #96. No Shopify theme changes, Vercel promotion, or production publication.
- **Affected files:** `tests/performance-lab-browser-qa.mjs`, `.github/workflows/portfolio-ci.yml`, `docs/portfolio-release-candidate-2026-11-22.md`, and `CHANGELOG.md`.
- **Change and reason:** Generate a fixed, reproducible JSON sample of Chrome navigation, paint, layout-shift, and same-origin resource timings at desktop and phone widths for five representative portfolio routes. Keep the test on GitHub's local Next.js server and retain its report in CI artefacts. Browser checks fail for HTTP errors, missing H1, visible horizontal overflow, JS page errors, or optional tracking requested without consent. This provides directional lab evidence without inventing real-user or CDN performance claims.
- **Documentation:** The test file explains synthetic measurement limits and data minimisation; the CI comments document its conditional execution and artefact; the release guide describes field-vs-lab limitations, the public backup résumé and accessible résumé contact data, and unverified optional GTM/Clarity vendor settings. No previously published data or analytics controls changed.
- **Validation performed:** Reviewed current GitHub Actions, Playwright browser conventions, the existing consent architecture, the public résumé backup and release notes. Checked the new JavaScript syntax with Node 22 locally. Created exact-branch Git blobs and added the report to the existing CI screenshot upload stage. A fresh GitHub Actions run is required to verify the actual lab measurements and release-candidate tests.
- **Release boundary:** PR #96 stays draft and unmerged. A branch push may trigger a Vercel preview; that is not production. Owner decisions on public résumé material, optional analytics configuration, third-party code rights, and actual live performance remain open.

## 2026-11-22 - Fix mobile consent-control size and align privacy palette

- **Target:** `bonvallite/developer-portfolio`, integration branch `integration/2026-11-22-cinematic-release`, draft PR #96. No Shopify theme edit or production release.
- **Affected files:** `app/components/consent-manager.css`, `app/components/ConsentManager.tsx`, `tests/homepage-browser-qa.mjs`, `tests/site-analytics.test.mjs`, `docs/portfolio-release-candidate-2026-11-22.md`, and `CHANGELOG.md`.
- **Change:** Make the persistent Privacy choices tab at least 44px high with 12px text and visible focus at every viewport; update consent styling to JRV obsidian/teal/ember and expose the panel's `aria-expanded` state. Does not change opt-in logic, rejection, or tracking vendor configuration.
- **Reason:** Real GitHub 390px screenshots show a difficult-to-read 9px setting with a smaller-than-recommended touch target.
- **Documentation:** Updated CSS/component comments, test comments, and the release-candidate notes; preserved all historical documentation.
- **Validation:** Reviewed existing code, screenshot archive and unit/browser tests. Added static target/ARIA checks and browser checks for computed size, viewport placement, keyboard reopening and re-rejection with no optional tracking. Fresh GitHub Actions and Vercel visual preview must be validated on the new SHA. Manual assistive technology checks and publisher privacy review remain open.
- **Release boundary:** PR #96 remains draft and unmerged; production and custom aliases unchanged. The existing public backup résumé privacy-review item is intentionally not edited.

## 2026-11-22 - Assemble combined JRV release candidate and reconcile browser checks

- **Target:** `bonvallite/developer-portfolio`, `integration/2026-11-22-cinematic-release`, derived from main `ac519c363bb303249adc911d0600679857df4a8d`. Draft only, no production publication.
- **Affected files:** 21 code/test/documentation files copied exactly from PRs #83, #92, #93 and #94; `.github/workflows/portfolio-ci.yml`; `CHANGELOG.md`; `docs/portfolio-release-candidate-2026-11-22.md`.
- **What and why:** Verify all four cinematic portfolio updates in a single integrated build before publication. The source PRs individually pass but change the same CI workflow and changelog; this release candidate unites browser checks without overwriting unrelated main code.
- **Inline documentation:** Existing comments remain intact in the exact source blobs. Added explanatory comments in the shared CI job, and release-candidate notes with exact SHA provenance, limitations and manual acceptance criteria.
- **Validation:** Checked latest main, source PR file lists and blob SHAs, unique non-overlapping source paths, preserved validation/safety steps and screenshot paths. Fresh GitHub Actions and exact-commit Vercel integrated preview are pending.
- **Release:** Keep all original PRs open and this candidate unmerged until CI, visual, responsive, privacy, accessibility and performance reviews pass and final publication is approved. No private Shopify theme or Worker code edited.

## 2026-11-21 - Preserve focused homepage screen-reader announcements after homepage redesign

- **Target:** Public portfolio repository `bonvallite/developer-portfolio`; branch `fix/home-journey-screen-reader-announcements`, PR #83. No Shopify theme files changed.
- **Affected files:** `app/components/HomeJourney.tsx`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `.github/workflows/portfolio-ci.yml`, and `CHANGELOG.md`.
- **Change:** Integrate the existing PR #83 accessibility fix with the latest `main` homepage, preserving its newer four-mode interactive project studio and existing SEO/privacy checks. Move the journey's polite atomic announcement from the entire display to its selected H3, while leaving the descriptive and diagram content readable normally. Add source and Enter/Space browser regression checks at four viewport widths; include accessibility-fix PRs in the existing browser QA job.
- **Why:** The previous parent live region could repeatedly announce an entire decorative workflow on a step change, and PR #83's earlier code conflicted with subsequently merged homepage and CI improvements.
- **Inline documentation:** Updated `HomeJourney.tsx` and both affected test comments to explain live announcement ownership and how keyboard behaviour is verified. Updated the CI job comment to reflect the newly included branch family.
- **Validation:** Reviewed the original PR #83 diff, current main sources, test coverage and CI workflow. Inspected exact file replacements against current main before constructing the merge; the refreshed GitHub Actions checks are pending until the new PR head is published. Prior PR #83 commit `aec1540` passed its GitHub validation and desktop/tablet/mobile browser checks before `main` advanced, but that evidence does not validate the new merged head.
- **Open checks:** Require fresh green GitHub Actions results and saved screenshots on the new head. Actual NVDA/VoiceOver speech needs manual testing; a source test alone cannot certify screen-reader output. No new Vercel API call or production deployment is requested during the daily quota restriction. Vercel Git integration could independently attempt a preview on push.
- **Release and recovery:** Keep this PR unmerged until revalidation and review. Revert via the PR branch history; production `main` and domain aliases are unchanged by this branch operation.

## 2026-11-21 - Improve CartonCloud enquiry pathways and remove remaining gold labels

- **Repository/branch:** `bonvallite/developer-portfolio`, draft PR #92 `feature/cartoncloud-event-studio-20261121`. No Shopify theme changes.
- **Files:** `app/cartoncloud-integration/page.tsx`, `app/cartoncloud-integration/cartoncloud-showcase.css`, `tests/cartoncloud-event-studio-browser-qa.mjs`, `tests/cartoncloud-story.test.mjs`, `CARTONCLOUD_INTEGRATION.md`, and `CHANGELOG.md`.
- **Change and reason:** Close the engineering case study with a relevant integration enquiry and a separate hiring pathway, rather than prioritising only further reading. Preserve the technical documentation and other-projects links. Use a fixed `mailto:` subject, readable 48px primary links, one-column tablet/phone presentation and clearly qualified claims. Replace legacy gold Tailwind labels with teal evidence styling and ember colouring for open verification, consistent with the cinematic JRV identity.
- **Documentation:** Updated nearby page/stylesheet comments, source and responsive browser tests, and public integration documentation. No form, CRM, analytics tag, external API, new runtime dependency, client order, or private Worker data was introduced.
- **Validation:** Inspected current PR and target sources, relevant CSS, browser/source assertions and documentation. Constructed changes against the verified original branch head; reviewed static preservation checks for the integration studio, evidence boundaries and other links. Added browser tests for the exact mailto/hiring destinations, action height, responsive grid and existing link retention, plus source safety checks. Fresh CI, screenshots and final-commit preview remain pending; prior green CI applies only to the preceding SHA.
- **Release/recovery:** Retain this draft and do not merge or manually invoke Vercel. GitHub-connected pushes might independently attempt a preview. Manual visual and assistive-technology checks remain open. Revert through PR history if validation fails.

## 2026-11-21 - Add project and hiring enquiry pathways to Python Analytics Lab

- **Target / branch:** `bonvallite/developer-portfolio`, `feature/python-analytics-story-studio-20261121`, draft PR #93. No Shopify theme or live portfolio release.
- **Affected files:** `app/analytics-lab/page.tsx`, `app/analytics-lab/analytics-studio.css`, `tests/analytics-lab-browser-qa.mjs`, `tests/analytics-studio.test.mjs`, `CHANGELOG.md`.
- **What changed:** Add a purpose-built, two-audience end-of-story enquiry panel: a fixed `mailto:hello@jrvallite.com` analytics/CRO project enquiry, a direct internal `/experience` hiring path, and an illustrative three-step definition/validation/handover summary. Use route-only teal/ember/obsidian styling with 48px minimum link targets, responsive one-column mobile layout, and clear fictional-evidence boundaries. Preserve existing archive links, CSV download, reconciliation, privacy note, and other-projects footer link.
- **Why:** The lab previously finished with technical reading links and an "Other projects" footer, leaving employers and prospective clients without a dedicated, obvious next step.
- **Inline documentation:** Update React's file and panel comments and CSS scope/constraints; document contact safety and responsive assertions in both browser and source tests.
- **Validation performed:** Inspected the current PR #93, page, route/legacy CSS, source and Playwright tests, existing documentation, and changelog. Prepared exact, unique replacements and static preservation checks on the verified branch head. Re-read the saved tests, corrected the browser grid parser to match whitespace, and simplified source assertions to literal link/route checks before relying on CI. New GitHub Actions tests, screenshots, and any release preview are pending the final commit; previous successful CI cannot validate a new SHA.
- **Security and disclosure:** No form, tracking listener, external script, CRM, analytics API, client data, or new dependency. The email link is a browser `mailto:` action and does not claim delivery or lead collection. The three-step pathway is illustrative, not a verified project outcome.
- **Release / recovery:** Keep PR #93 draft and unmerged. Do not call Vercel until the deployment allowance and final-commit preview plan permit it. Revert via PR commit if checks fail; current `main` and production aliases remain unchanged. Github-connected pushes may independently request a Vercel preview.

## 2026-11-21 - Improve mobile B2B demonstration context controls

- **Target / branch:** Public JRV portfolio, `bonvallite/developer-portfolio`, `feature/b2b-entitlement-story-20261121` (PR #94). No Shopify theme changes or deployment.
- **Affected files:** `app/b2b-modernisation/b2b-showcase.css`, `tests/b2b-entitlement-story-browser-qa.mjs`, `docs/b2b-portfolio-story-2026-11-21.md`, `CHANGELOG.md`.
- **What changed:** Replace tiny 8px context-switch text with 12px and 44px-high interactive targets; reflow the four fictional retail/B2B contexts into a two-by-two grid at phone widths of 480px and below. Improve caption legibility and add browser assertions for computed sizes, overflow, grid shape and Space-key activation.
- **Why:** Improve the visual consistency, readability, and motor accessibility of the B2B hero on narrow phones without changing shared pricing or entitlement state.
- **Inline documentation:** Explain the min-size decision and responsive rule in route-scoped CSS; explain actual runtime assertions in the Playwright test and update the source-linked project documentation.
- **Validation:** Inspected the existing component, legacy and overriding styles, test suite, source notes, and current branch. Constructed changes against the exact branch head with unique patch markers and static preservation assertions. Re-read the saved browser suite and corrected its CSS grid-column parser to match whitespace instead of a literal backslash sequence before accepting the result. Fresh GitHub Actions browser/CI checks remain pending until the new commit runs; the old green run applies only to the prior SHA.
- **Release boundary:** Keep PR #94 as draft and unmerged. Vercel previews and production remain on hold until the external deployment quota allows a final-commit preview. The GitHub integration may independently attempt previews on branch updates. Manual device/assistive-technology validation and comparison to CI screenshots remain open.

## 2026-11-20 - Back up and rebuild the cinematic JRV portfolio on a protected branch

- **Scope:** `bonvallite/developer-portfolio`; backup `backup/2026-11-20-pre-cinematic-rebuild` at `cbb656e9`; proposed branch `redesign/2026-11-20-cinematic-portfolio`. Production unchanged until review.
- **Affected files:** `app/components/ServicePage.tsx`, `app/components/cinematic-service.css`, `app/page.tsx`, `app/cinematic-home.css`, `app/components/HomeJourney.tsx`, `app/components/LeadComposer.tsx`, `app/components/QuickContactDock.tsx`, `app/components/ConsentManager.tsx`, `app/components/consent-manager.css`, `app/layout.tsx`, `app/globals.css`, `app/privacy/page.tsx`, `next.config.ts`, `tests/site-analytics.test.mjs`, `tests/cinematic-home.test.mjs`, `tests/homepage-browser-qa.mjs`, `scripts/check-seo-publication.mjs`, `.github/workflows/portfolio-ci.yml`, `docs/portfolio-rebuild-2026-11-20.md`, `docs/analytics-consent-audit-2026-11-19.md`, `README.md`, `CHANGELOG.md`.
- **Change:** Replace the crowded homepage with a wider JRV cinematic storefront-to-systems narrative, four project stories, four redesigned indexed service landing pages, interactive approach, employer and client pathways and direct enquiry composer with copy-email fallback. Add a scroll-triggered contextual project CTA only on long case studies, never over homepage or service hero actions. Replace initial GTM/Clarity/Vercel tracking with explicit consent, remove the render-blocking Google Fonts stylesheet and unused remote screenshot preconnect, and apply privacy and frame-protection response headers. Add homepage and privacy regression tests and browser screenshot QA.
- **Reason:** Improve clarity, professional credibility, lead conversion, performance posture, responsive accessibility and data minimisation without publishing client data or fake growth figures.
- **Validation:** Backup branch verified; initial PR #81 standard checks and Chrome QA passed. A subsequent service-page and screenshot-capture refinement requires fresh CI and visual review before merge. Private assets, public Git history, live third-party tags and real Core Web Vitals remain independently unverified; see audit document. No public zero-leaks guarantee.

## 2026-11-20 - Add visible architecture diagram and functional analytics dashboard demo

- **Repository and branch:** `bonvallite/developer-portfolio`, `feature/analytics-visual-demo-20261120`, based on latest `main` at branch creation.
- **Affected files:** `app/data-extraction-automation/page.tsx`, `app/data-extraction-automation/visual-demo.tsx`, `app/data-extraction-automation/visual-demo.css`, `tests/case-study-browser-qa.mjs`, `.github/workflows/portfolio-ci.yml`, `README.md`, `CHANGELOG.md`.
- **Change:** Add clearly visible, clickable architecture diagram covering six platforms and four processing stages, plus a realistic responsive fictional reporting dashboard with source-specific KPI cards, trend bars, CSV tables, a sample-period selector, and a client-side fictional CSV download. Promote “Try interactive demo” as the hero CTA. Keep the existing architecture explanation, walkthrough, and 17-file code explorer.
- **Why:** The published case study only had a static text-heavy platform diagram and code explorer; users could not find a tangible reporting mock-up or testable end-to-end visual flow.
- **Privacy and fidelity:** All dashboard data and exports are explicit fictional local fixtures. No live tokens, customer metrics, employer APIs, or claims of verified exports. The Shopify sample is a separate illustrative reporting handover, not verified GraphQL extraction.
- **Validation:** Added browser assertions for all six source nodes, pipeline stages, data switching, period selection and fictional CSV download across desktop, tablet and mobile. GitHub Actions and Vercel preview validation required before release.

## 2026-11-20 - Classic résumé editorial layout refinement
- **Repository and branch:** `bonvallite/developer-portfolio`, `design/classic-resume-refinement-20261120`.
- **Affected files:** `app/resume/resume.css`, `app/resume/resume-export.ts`, `README.md`, `CHANGELOG.md`.
- **Why:** The Classic résumé's full-width dark header and generic content treatment were visually heavy and insufficiently polished for direct employer presentation.
- **Changes:** Replaced its HTML preview's solid teal masthead with ivory paper, a restrained teal ribbon, serif name, subtle gold rule, better contact hierarchy, role/dates separation, and section dividers. Aligned Classic PDF's first-page masthead with white-paper typography and teal accents, and gave Classic Word a serif title and understated section rules. ATS format and approved career content remain unchanged.
- **Validation:** Source reviewed before editing; GitHub Actions checks, live deployment and rendered PDF/Word visual validation to be verified before claiming release complete.


## 2026-11-20 - Add analytics case study to the XML sitemap

- **Repository and branch:** `bonvallite/developer-portfolio`, `fix/analytics-case-study-sitemap-20261120` (from latest `main`).
- **Files:** `app/sitemap.ts`, `scripts/check-seo-publication.mjs`, `app/data-extraction-automation/page.tsx`, and `CHANGELOG.md`.
- **Change:** Add the publicly released `/data-extraction-automation` page to the sitemap; introduce a regression check for its sitemap inclusion and self-referencing canonical. Correct case-study inline comments to reflect the published sanitised code archive and its limitations.
- **Reason:** The deployed case study has valid metadata and a canonical but was missing from sitemap discovery. Avoid overwriting newer changes.
- **Validation:** Source inspection confirmed the missing route and valid canonical. CI and Vercel preview checks are required before merge; no production files changed in this branch.

## 2026-11-20 - Resume presentation and export overhaul
- **Target:** `bonvallite/developer-portfolio`; branch `design/resume-editorial-refresh-20261120`.
- **Affected:** `app/resume/page.tsx`, `app/resume/resume.css`, `app/resume/resume-export.ts`, `README.md`, `CHANGELOG.md`.
- **Why:** Both résumé variants lacked considered typography and spacing; Classic PDF placed a decorative sidebar across the body text region, and mobile previews were forced to a wide desktop minimum.
- **Change:** Rebuilt HTML preview spacing and responsive layout, established distinct deep-teal Classic and restrained ATS visual identities, replaced PDF's overlapping sidebar with a full-width editorial header, added safe continuation-page headers and folios, improved Word typography, preserved readable bullet markers in generated PDF text, and clarified résumé chooser copy. All versions retain the existing approved shared career data.
- **Validation:** Source inspected; automated tests, type checking, production build and live-route verification pending.


## 2026-11-20 - Complete ATS-friendly download URL and filename

- **Files:** `app/resume/page.tsx`, `app/resume/[design]/page.tsx`, `app/resume/[design]/[format]/route.ts`, `scripts/check-seo-publication.mjs`, `README.md`, `CHANGELOG.md`.
- **Change:** Canonical public ATS paths are `/resume/ats`, `/resume/ats/pdf`, and `/resume/ats/word`; both files download as `JRV-Resume-ATS-Friendly-2026` with the appropriate extension. Legacy `/resume/modern` and its download URLs remain valid but now use the same ATS-friendly export and filename.
- **Reason:** Remove ambiguous “Modern” filenames while preserving existing bookmarks and limiting the chooser to two unambiguous PDF download actions.
- **Validation:** Check GitHub CI, all old and new HTTP routes, download content types, PDF author and creator properties and DOCX core-properties, and Vercel production aliases. `scripts/check-seo-publication.mjs` explicitly validates only permitted `classic|modern|ats` variants.


## 2026-11-20 - Simplify résumé downloads and attribute document metadata accurately

- **Affected files:** `app/resume/page.tsx`, `app/resume/resume.css`, `app/resume/resume-export.ts`, `app/resume/layout.tsx`, `app/resume/[design]/page.tsx`, `app/resume/[design]/[format]/route.ts`, `README.md`, `CHANGELOG.md`.
- **Purpose:** Give employers two unambiguous primary PDF buttons: ATS-Friendly Resume and Classic Resume. Keep browser previews and editable Word options as secondary actions.
- **ATS file:** Conventional single-column, real text and standard headings. Removed PDF decorative rule, header ornaments and heading bars from the ATS variant. Keep the Classic teal variant distinct.
- **Document properties:** PDF Info now includes the user's approved name as Author and uses the truthful JRV Portfolio Resume Export service as Creator/Producer. DOCX package contains a core-properties Author and Last Modified By set to the owner, descriptive Title, Subject and Keywords, and an application property describing the actual export service. Do not invent a named human editor, Microsoft Word, Adobe or another tool as document producer.
- **Privacy:** No new AI-platform provenance strings or source paths included in downloadable documents. This is not a claim that an AI-assisted drafting process never occurred; the repository revision history is unchanged. Continue `noindex, noarchive` on public download files and résumé pages.
- **Compatibility:** Existing paths `/resume/modern/pdf`, `/resume/classic/pdf`, and Word/preview variants remain valid. Legacy `public/JRV-Resume.pdf` and original archived backup remain untouched.
- **Validation:** GitHub source and tests, TypeScript and production build, live export response status, file signatures, PDF metadata and text content, and DOCX metadata checks required before marking production complete. ATS-friendliness is a design objective, not a guarantee from every ATS provider.


## 2026-11-20 - Publish classic and modern resume options (American English)

- **Files:** `app/resume/resume-data.ts`, `app/resume/resume-export.ts`, `app/resume/resume.css`, `app/resume/layout.tsx`, `app/resume/page.tsx`, `app/resume/[design]/page.tsx`, `app/resume/[design]/[format]/route.ts`, `app/page.tsx`, `app/experience/page.tsx`, `README.md`, `CHANGELOG.md`.
- **Change:** Add two accessible on-site resume layouts (original-inspired Classic / modern editorial), generate public PDF and editable DOCX downloads on demand from one shared career-data module, and update portfolio navigation to present both choices.
- **Content:** American English; independent Shopify role January 2019–February 2026; Peter Augustus February 2026–present; owner-approved public email and telephone.
- **Privacy:** Resume preview routes have explicit `noindex` metadata and downloadable files emit `X-Robots-Tag: noindex, noarchive`. This is a discoverability signal, not access control. Public-facing search metadata remains skills-led.
- **Preservation:** The original `public/JRV-Resume.pdf` and separately archived `backups/resumes/JRV-Resume-2026-Original.pdf` remain unchanged for recovery and old links. New downloads are served under `/resume/{classic|modern}/{pdf|word}`.
- **Validation:** Require GitHub CI (publication-safety scan, tests, TypeScript and production build) and live HTTP, PDF/DOCX format and correct-content checks before claiming release.


## 2026-11-20 - Archive original résumé before approved US English revision

- **Target:** `bonvallite/developer-portfolio`, branch `backup/resume-original-before-us-2026`.
- **Files:** `backups/resumes/JRV-Resume-2026-Original.pdf`, `CHANGELOG.md`, `README.md`.
- **Change:** Preserved the exact 323,929-byte original public résumé at `backups/resumes/JRV-Resume-2026-Original.pdf` by reusing existing Git blob `a7d4648238f748f625004890bb8aac4b5443915b`. The active `public/JRV-Resume.pdf` remains unchanged until the approved 2026 American English two-page PDF can be uploaded and verified.
- **Why:** Maintain an explicitly named recovery copy in addition to Git history before replacing the public download.
- **Privacy:** The archived original can contain identifying and out-of-date contact details. This backup is in the public repository, not linked from the website; GitHub repository access can still expose it.
- **Validation:** Verified original file path, blob SHA and file size from latest main Git tree, then created the archive path using that same blob with no content modifications. Website and production PDF replacement remain pending.


## 2026-11-19 - Reconcile case study with current production homepage and professional links

- **Target:** `bonvallite/developer-portfolio`, PR #39; `main` commit `2456b99b564b906dde2de29c5a9bd94e9abacf26`.
- **Files:** `app/page.tsx`, `app/experience/page.tsx`, `README.md`, `CHANGELOG.md`.
- **Change:** Preserved newer homepage rotation, restored JRV identity, professional links and résumé, new B2B pages, while adding the analytics case study to the latest project evidence layout. Reconciled both changelog histories.
- **Reason:** Avoid overwriting unrelated work during release.
- **Validation:** Full CI required on reconciled branch. No theme files or customer records changed.

## 2026-11-19 - Complete local-browser QA for analytics case study

- **Target:** `bonvallite/developer-portfolio`, branch `feature/google-analytics-api-portfolio-20261119`, PR #39. No production merge or manual Vercel deployment.
- **Affected files:** `tests/case-study-browser-qa.mjs`, `.github/workflows/portfolio-ci.yml`, `app/data-extraction-automation/interactive-lab.tsx`, `CHANGELOG.md`.
- **Change:** Added Playwright Chrome QA on a locally served Next.js build for desktop (1440×900), tablet (768×1024), and mobile (390×844). Checks route/structured output, the cinematic hero, absence of horizontal overflow, interactive lesson and code-tab controls, 17-file archive display, archive URL response and JavaScript page errors. Uploaded full-page screenshots as a seven-day GitHub Actions artifact.
- **Fix identified by browser QA:** Corrected the lesson tuple's positional mapping: `[stage, heading, description, deliverable]`. Previously the component displayed the description as the heading and omitted the deliverable.
- **CI configuration:** Replaced unsupported Playwright browser installation on Ubuntu 26.04 with an Ubuntu 24.04 runner and the runner-provided Chrome browser. Browser checks are restricted to this feature branch's pull requests to limit unrelated CI work.
- **Validation:** GitHub Actions run [#44529578132](https://github.com/bonvallite/developer-portfolio/actions/runs/44529578132) passed baseline SEO/privacy, publication safety, JavaScript/Python tests, TypeScript, production build and all three browser viewport checks. GitHub artifact `case-study-browser-qa` contains `desktop-full.png`, `tablet-full.png`, and `mobile-full.png`; downloaded and visually reviewed. External Vercel preview exists for merge commit `ef8bf211`, but the current post-QA changes were tested locally in GitHub, not deployed to production.

## 2026-11-19 - Merge analytics pipeline case study with current homepage work

- **Target:** `bonvallite/developer-portfolio`, `feature/google-analytics-api-portfolio-20261119`, PR #39.
- **Scope:** homepage selected-work case study card and matching project-evidence mapping; experience page link; case-study route and interactive lab; sanitised Python archive; README and Python portfolio documentation.
- **Resolution:** Retain current `main` homepage rotation/gallery, project storytelling and experience storefront showcases; introduce only the analytics project and source-safe links. Reconcile the two changelog branches without dropping either history.
- **Validation:** Source-level merge conflict review, no private data added. GitHub Actions must rerun on reconciled commit; release remains draft and unmerged.

## 2026-11-19 - Restore portfolio CI trigger and confirm merge blocker

- **Target:** `bonvallite/developer-portfolio`, branch `feature/google-analytics-api-portfolio-20261119`, draft PR #39.
- **Affected files:** `.github/workflows/portfolio-ci.yml`, `CHANGELOG.md`.
- **Change:** Restored the standard `main`-only push trigger while retaining the existing `pull_request` trigger. The temporary feature-branch push trigger had been used to obtain a complete GitHub Actions validation run.
- **Reason:** Keep normal CI conventions and avoid ongoing duplicate branch push workflows after successful verification.
- **Validation:** GitHub Actions run #44520783303 passed the safety, SEO, JavaScript unit, Python unit, TypeScript and Next.js build checks on commit `0e753407`. Archive readback contains 17 Python files and a targeted scan found no personal Windows paths, email addresses, or known employer identifiers. GitHub PR API currently reports `mergeable_state: dirty`, so this branch is **not merge-ready**; conflicts against `main` still require resolution. No production merge was performed.

## 2026-11-19 - Publish sanitised Python source and interactive cinematic case study (GitHub only)

- **Target:** `bonvallite/developer-portfolio`, branch `feature/google-analytics-api-portfolio-20261119`, draft PR #39, no approved production merge.
- **Affected files:** `public/case-studies/ecommerce-analytics/sanitised-python-source-archive.md`, `app/data-extraction-automation/interactive-lab.tsx`, `app/data-extraction-automation/page.tsx`, `README.md`, `CHANGELOG.md`.
- **Change:** Published the full content of 17 owner-uploaded Python scripts in a public, sanitised Markdown archive; added a five-stage educational walkthrough, selectable Python code examples and explanations, and a CSS-only cinematic pipeline visual. Linked the archive from the interactive case study and documented the important limits.
- **Why:** Communicate the real engineering process from business requirements to API-based delivery, and make substantial Python work inspectable without publishing private client identifiers or raw datasets. Keep the page lightweight and accessible.
- **Documentation:** Added source-provenance and confidentiality comments in the code; updated README to reflect that the sanitised scripts are now publicly available rather than withheld.
- **Sanitisation:** Replaced the GA4 property ID, Search Console site/property, employer brand search expressions and Windows user paths with example values. No OAuth client secrets, access tokens or raw customer data were uploaded. The source is educational and not configured to run against live systems as provided.
- **Validation:** Confirmed GitHub content readback for the case-study page, interactive component and archive; scanned those files for known private identifiers; confirmed 17 Python sections in the source archive. TypeScript, npm tests, public-safety script, production build and browser QA remain **unverified** in this session. GitHub commits can automatically trigger Vercel previews even though no direct Vercel operation was requested.
- **Release:** Draft PR only; no merge to main.

## 2026-11-19 - Rebuild extraction case study as problem-to-solution story (GitHub only)

- **Target:** `bonvallite/developer-portfolio`, branch `feature/google-analytics-api-portfolio-20261119`, draft PR #39. No merge or manual Vercel action.
- **Affected files:** `app/data-extraction-automation/page.tsx`, `CHANGELOG.md`.
- **Change:** Replaced the text-heavy case study with a five-stage editorial narrative, platform favicon/source architecture, lightweight native HTML interactive code disclosures, output catalogue, clear CTA links and responsive dark/gold styling. Updated GA4 statements using the 10 source-reviewed Python modules. Added Bing as a documented extraction platform, with Shopify/Klaviyo kept distinct from verified API scripts.
- **Reason:** Show how an original 12-month business reporting brief became a documented multi-platform data engineering workflow, without consuming client-side UI resources or publishing client data.
- **Inline documentation:** Records public-safe code provenance, external favicon loading, source limits, and distinction between Shopify GraphQL / Bash skills and unverified involvement in this particular extraction.
- **Validation:** GitHub source inspection and type-oriented static review before write. Full local tests, safety scanner, TypeScript compilation, browser QA and any Vercel build have not been run here. Feature branch only. Note that automatic Vercel integration may still create a preview from GitHub commits.

## 2026-11-19 - Clarify 12-month cross-platform extraction purpose

- **Target:** `bonvallite/developer-portfolio`, review branch `feature/google-analytics-api-portfolio-20261119`, Vercel preview only.
- **Affected files:** `app/data-extraction-automation/page.tsx`, `app/page.tsx`, `CHANGELOG.md`.
- **Change:** Repositioned the case study as a 12-month, multi-dataset workflow covering GA4, Search Console and Google Ads, and revised the featured project description. Documented distinct platform methods and dataset types rather than implying a single Python script implements all three.
- **Reason:** Explain the business purpose of extracting detailed underlying data rather than screenshots or dashboard summaries.
- **Documentation:** Updated inline comments separating independently inspected GSC Python and Ads JavaScript sources from user-reported GA4 API configuration. Preserved confidentiality and limitations.
- **Validation:** Source and saved content checked; latest Vercel preview build and CI must be confirmed before release. No production merge.


## 2026-11-19 - Display Python ranking calculation on Vercel case study

- **Target:** `bonvallite/developer-portfolio`, branch `feature/google-analytics-api-portfolio-20261119`, Vercel preview only.
- **Affected files:** `app/data-extraction-automation/page.tsx`, `CHANGELOG.md`.
- **Change:** Embedded a read-only, formatted excerpt from the owner-supplied Search Console Python `fetch_monthly_keywords()` function, with a mobile-scrollable code panel and explanation of impression-weighted search position and observed-period changes.
- **Reason:** Let prospective employers and clients inspect real Python logic, alongside the business purpose of the resulting SEO dataset.
- **Inline documentation:** Added component comments identifying the provenance, read-only display and dependency on the private `get_daily_query()` helper. The portfolio does not run the script or connect to Google accounts.
- **Safety and validation:** Source-specific identifiers, private data and credentials omitted. GitHub file retrieval and updated commit must be checked; full automated tests, browser/mobile QA and Vercel build remain separately verifiable.
- **Release:** Feature branch only, no production merge.


## 2026-11-19 - Showcase ecommerce API extraction and data value

- **Target:** `bonvallite/developer-portfolio`, review branch `feature/google-analytics-api-portfolio-20261119`, Vercel preview only.
- **Affected files:** `app/data-extraction-automation/page.tsx`, `app/page.tsx`, `app/python-automation/page.tsx`, `app/experience/page.tsx`, `skills/python-automation-portfolio/SKILL.md`, `README.md`, `CHANGELOG.md`.
- **Change:** Added a public-safe case study of Python Google Search Console API exports and JavaScript Google Ads reporting scripts; described authentication, pagination, CSV exports, data limitations and value for ecommerce SEO, paid media and conversion measurement. Linked it from projects, skills, Python and experience sections; extended reusable documentation.
- **Reason:** Make demonstrated scripting, technical depth and the practical value of resulting datasets visible to potential employers and clients.
- **Inline documentation:** Added context and confidentiality notes in the case study and homepage, and kept reusable skill and README aligned.
- **Validation:** Reviewed source descriptions and repository contents prior to writes; code execution, CI, safety scan, Next.js build and Vercel preview verification must be reported after remote checks. Do not infer successful business exports or production release.
- **Release:** Review branch only; no merge or production deployment authorised.


## 2026-11-19 - Restore owner-requested résumé, professional profiles and webmail shortcut
- **Target:** `bonvallite/developer-portfolio`, `fix/restore-jrv-professional-links-webmail-resume` based on `main`.
- **Affected files:** `app/page.tsx`, `app/experience/page.tsx`, `public/JRV-Resume.pdf` (restored unchanged from historical Git blob), `app/globals.css`, `README.md`, `CHANGELOG.md`.
- **Reason:** The 18 November privacy-led cleanup intentionally removed these links and the original name-specific résumé PDF. The site owner explicitly requested their return.
- **Change:** Restore the archived résumé under a neutral filename; display résumé links in homepage navigation, contact and Experience; restore previously used LinkedIn, Google Developer and Wikipedia destinations; add an authorised-user webmail login at `https://webmail.jrvallite.com/`, separate from public email enquiries to `hello@jrvallite.com`.
- **Privacy:** Public profile links and the historic résumé may still identify the portfolio owner. The original document's details have not been rewritten, and its internal email may be out of date. Preserve name-free SEO metadata and existing sensitive-information guards.
- **Validation:** Compared source against historical commit `caf282f`, confirmed historic PDF Git blob `a7d4648` and verified the newly restored path points to that exact 323,929-byte blob in Git tree `5a9eb8b`. Confirmed the four contact/profile destinations, separate webmail shortcut and retained domain email in source. CI and Vercel deployment checks to follow.



## 2026-11-19 - Cinematic Shopify B2B modernisation case study
- **Branch:** `feature/cinematic-b2b-final-mainline-20261119`, based on current `main` to preserve later portfolio/SEO fixes.
- **Files:** `app/b2b-modernisation/page.tsx`, `app/b2b-modernisation/CinematicB2B.tsx`, `app/b2b-modernisation/cinematic.css`, `app/page.tsx`, `tests/b2b-cinematic.test.mjs`, `CHANGELOG.md`.
- **Change:** Five cinematic charcoal-and-gold chapters: before/after, contextual Markets/Catalogues, fictional price laboratory and eligibility switch, six-step buyer workflow, and historical business impact. Added a homepage case study link.
- **Reporting:** Legacy exact `wholesale`, `wg_wholesale`, `WholesalePA1` order tags are deduplicated and use exported eligible order values less refund snapshots; broader customer-tag evidence is optional. Shopify native B2B net sales is a separate accounting definition, never summed with legacy. July go-live is user-reported, not independently dated. A$10,000 incremental monthly scenario is explicitly hypothetical.
- **Commercial comparison:** AOV and returning customer rate figures are supplied as distinct customer cohort data and kept separate from native B2B ShopifyQL history. No verified causal conversion, revenue, or app-saving claims.
- **Docs and accessibility:** Existing global theme stays unchanged. Route CSS is scoped, responsive, keyboard-focused, reduced-motion aware; interaction comments explain limitations. No new packages, credentials, private customer identities, or real merchant catalogue prices.
- **Verification:** Automated checks cover chapters, data boundaries, SEO and reduced motion; GitHub publication safety, test suites, TypeScript and Next.js production build must pass before merge/release. Vercel publication is subject to platform deployment quota.


## 2026-11-19 - Correct public wordmark to JRV
- **Target:** `bonvallite/developer-portfolio`, branch `fix/replace-ec-wordmark-with-jrv-20261119`.
- **Affected files:** `app/page.tsx`, `app/layout.tsx`, `app/cartoncloud-integration/page.tsx`, `app/conversion-audit/page.tsx`, `app/RotationArchive.tsx`, `README.md`, `CHANGELOG.md`.
- **Change and reason:** Replaced the mistaken EC. wordmark with user-confirmed JRV throughout visible navigation and archive elements. Aligned footer and site metadata with JRV while retaining Shopify Commerce Engineering as a descriptive service label. Preserved the original `{JRV}` favicon and public contact email `hello@jrvallite.com`.
- **Validation:** Reviewed each affected source file and its comments before editing; CI and deployment verification to follow the commit.


## 2026-11-19 - EC. public branding, {JRV} favicon and domain email
- **Target:** `bonvallite/developer-portfolio`, branch `fix/brand-ec-jrv-favicon-contact-email-20261119`, Next.js/Vercel portfolio.
- **Affected files:** `app/page.tsx`, `app/privacy/page.tsx`, `app/layout.tsx`, `README.md`, `scripts/public-safety-allowlist.json`, `CHANGELOG.md`.
- **Change:** Confirmed EC. is the public website wordmark; retained the original approved {JRV} gold-on-charcoal browser favicon unchanged in `app/icon.svg`. Replaced three homepage role/project mailto destinations and one privacy enquiry mailto destination from the retired personal Gmail address to `hello@jrvallite.com`. Updated nearby source comments and current-brand documentation.
- **Reason:** Keep the visible company-style identity and contact address consistent, while preserving the separately approved favicon and privacy-led SEO.
- **Validation:** Audited public Next.js routes, root layout, existing favicon and contact links; verified the four old mailto destinations before replacement. Initial GitHub safety scan flagged the new public domain email; the exact-match safety allowlist was updated to the newly approved address. GitHub Actions, build and live Vercel verification recorded separately following commit.
- **Release:** Changes staged for PR; do not claim production until Vercel confirms the matching commit as READY.


## 2026-11-19 - Rebase homepage discovery link onto current production source

- **Target:** `bonvallite/developer-portfolio`, feature branch `feat/gift-packaging-homepage-link-current-20261119`, based on `main` commit `8c8828c`.
- **Affected files:** `app/page.tsx`, `CHANGELOG.md`.
- **Change:** Added a selected-work homepage callout linking to the existing independent fictional `/gift-packaging-reference` demo, preserving newer homepage changes made after the original PR #40 branch.
- **Reason:** Make the published gift packaging demonstration discoverable to employers and clients without overwriting 17 newer commits on `main`.
- **Inline documentation:** Comment beside the callout explains its independent authorship and lack of merchant checkout/payment access.
- **Validation:** Exact insertion anchor and internal link confirmed by source inspection. GitHub Actions, Next.js build, safety checks, Vercel preview and browser/mobile navigation to be verified after push.
- **Release/recovery:** Review branch only; revert this scoped commit to remove the homepage link while retaining the independent demo route.


## 2026-11-18 - Align Fieldstone gift packaging demo with portfolio palette

- **Target:** `bonvallite/developer-portfolio`, review branch `feat/fieldstone-gift-packaging-20261118`, Vercel preview only.
- **Affected files:** `public/gift-packaging-reference/index.html`, `app/gift-packaging-reference/page.tsx`, `CHANGELOG.md`.
- **Change:** Updated the isolated demo's palette and typography to match the public portfolio: charcoal `#0B0E12`, warm gold `#D9B47C`, cream-white text, muted greys, DM Sans, and Space Grotesk. Styled tabs, gift card, buttons, panels, drawer, controls, focus states, and mobile layouts. Matched the Next.js iframe page backdrop to avoid a light surround.
- **Reason:** The previous cream/white and brown theme was visually inconsistent with the portfolio.
- **Inline documentation:** Updated the embedded stylesheet ownership comments and Next.js iframe documentation. No cart logic, merchant integration, or live Shopify theme was changed.
- **Validation:** Source-only CSS/palette and page wrapper review before commit; full browser desktop/mobile QA and Vercel preview validation are pending. Existing prototype validation limitations still apply.
- **Release/recovery:** Draft PR #38 only; revert this style-only commit to restore the original demo appearance.


## 2026-11-18 - Add independent Fieldstone gift packaging cart demonstration

- **Target:** Public Next.js developer portfolio, feature branch `feat/fieldstone-gift-packaging-20261118`, Vercel preview only.
- **Affected files:** `app/gift-packaging-reference/page.tsx`, `public/gift-packaging-reference/index.html`, `CHANGELOG.md`.
- **Change:** Added a standalone, fictional six-view gift packaging demonstration with shared in-memory cart state, optional priced packaging, quantity limit of one, removal when the last ordinary product is removed, simulated checkout and example order email. The Next.js route isolates the demo in an iframe; no live Shopify endpoints are called.
- **Reason:** Present the complete customer-facing cart journey as an interactive technical portfolio example without exposing private merchant implementation.
- **Inline documentation:** The page explains sandbox isolation; the HTML script documents its owned cart state and lack of network requests.
- **Validation performed:** Standalone JavaScript syntax validated with `node --check`; ZIP integrity verified. Full Next.js test suite, public safety scan, TypeScript check, build, browser desktop/390px QA, and Vercel preview readiness remain pending.
- **Release/recovery:** Proposed feature branch only, not merged; revert this feature commit to remove the new route and static asset.


Entries record changes from 22 October 2026 onwards. Earlier repository history remains available in Git commits and pull requests.

## 2026-11-16 - Relocate Microsoft Clarity to document head without duplicate tracking

- **Target:** `bonvallite/developer-portfolio`, Vercel `developer-portfolio` (team `my-dojo`, project `prj_sAyVySdCHlqUTAasaGh1FyYkk8MY`), feature branch `fix/clarity-head-single-install-20261116`, public portfolio domain `www.jrvallite.com`.
- **Affected files:** `app/layout.tsx`, `tests/site-analytics.test.mjs`, `README.md`, `CHANGELOG.md`.
- **Change:** Relocated the existing Microsoft Clarity loader for public project `zekmhvjftc` from `next/script` with `afterInteractive` in the layout body into exactly one server-rendered native inline `<script>` in the shared document `<head>`, retaining the exact owner-provided asynchronous loader. Removed the old instance and its now-unused import. Kept GTM `GTM-KVJVH4VM` and Vercel Analytics intact.
- **Reason:** The owner requested the Clarity snippet again, after specifically asking about `<head>` placement. It was already installed; relocation rather than duplicate insertion meets that placement preference while avoiding two trackers.
- **Inline documentation:** Updated comments beside the script to describe the single owner, external async loader, duplicate risks and visitor consent dependency; revised README and site-analytics assertions to cover head placement and no duplicate Clarity instance.
- **Privacy:** No consent-management or visitor privacy notice was added. Verify applicable consent and the Clarity workspace configuration separately. Clarity may also be configured through GTM, which is outside the repository audit.
- **Validation:** GitHub PR #33 completed successfully. CI run `43886662462` passed the publication safety scan, JavaScript and Python tests, TypeScript checks, and Next.js production build. Vercel preview and production deployment returned `READY`. Authenticated HTTP checks returned 200 on both the production deployment URL and `https://www.jrvallite.com/`. Both rendered HTML responses contain exactly one native `<script id="microsoft-clarity">` in `<head>`, the correct project ID and async loader, no duplicate Clarity script element in `<body>`, and the existing GTM container. Browser network capture and the Clarity dashboard have not been checked; data arrival and consent behaviour therefore remain unverified.
- **Release and recovery:** Merged pull request #33 as commit `445032e8d5a184bdb39decf6f654b386731c3438`. Vercel production deployment `dpl_EWw5rLVQcdjfFweQc94zqvPjd9Ck` is READY. Revert the scoped head relocation to restore the previous body `afterInteractive` behaviour without touching GTM or Vercel Analytics.

## 2026-11-16 - Add Google Tag Manager to portfolio document head

- **Target:** `bonvallite/developer-portfolio` Next.js root layout, Vercel `developer-portfolio` (`prj_sAyVySdCHlqUTAasaGh1FyYkk8MY`), team `my-dojo`, feature branch `feat/gtm-kvjvh4vm-20261116`, intended production domain `jrvallite.com`.
- **Affected files:** `app/layout.tsx`, `tests/site-analytics.test.mjs`, `scripts/public-safety-allowlist.json`, `README.md`, `CHANGELOG.md`.
- **Change:** Installed the owner's Google Tag Manager container `GTM-KVJVH4VM` once for all routes, preserving their provided asynchronous `gtm.js` URL and `dataLayer` / `gtag('js', new Date())` initialisation. Initially tried Next.js `beforeInteractive`, but preview HTML showed only a GTM preload in `<head>` and its script execution queue in `<body>`. Corrected the implementation to two native HTML script elements immediately within the explicit shared root `<head>`, matching Google's manual placement requirement.
- **Reason:** Enable the requested sitewide Google tag without repeated per-page insertion, while preserving existing independent Clarity and Vercel Analytics integrations.
- **Inline documentation:** Updated root layout comments to explain direct `<head>` placement, the preview-discovered `beforeInteractive` limitation, duplication avoidance and privacy dependencies. Expanded site analytics tests, README instructions and the allowlist explanatory JSON comment.
- **Privacy/scope:** Does not add a consent manager or modify GTM's published workspace, its tags, triggers, destinations, or conversion configuration. Verify notice and consent obligations separately. Google no longer requires a separate `noscript` iframe in the new manual snippet provided.
- **Safety and validation:** The first CI scan flagged the public GTM ID. A narrowly scoped exact-string allowlist entry for `GTM-KVJVH4VM` fixed this without relaxing other rules. The final GitHub Actions CI run `43884589048` passed the publication scan, JavaScript tests, Python tests, TypeScript checks, and Next.js production build. The final Vercel preview returned HTTP 200 and showed one actual async `gtm.js` script and inline `dataLayer` initialiser inside the server-rendered `<head>`. The production build also returned READY. An authenticated live URL fetch of `https://www.jrvallite.com/` returned HTTP 200 with those same two head elements, one external GTM loader, and the expected ID. `https://jrvallite.com/` returned an existing HTTP 308 redirect to the www domain. Google Tag Assistant, downstream measurement, and consent behaviour have not been browser-tested.
- **Release:** Pull request #32 merged to `main` as commit `e0dbcf6eae8d5b642dde0f59f8538139b00ff527`. The production deployment `dpl_EtxckU1Z6hqq5gRCo5Z9dinshapT` reached READY and was verified through its deployment URL and the live www domain.
- **Recovery:** Revert only the GTM `<head>` script elements and related documentation/tests and narrow public-ID allowlist entry; retain Clarity and Vercel Analytics.

## 2026-11-16 - Sitewide Microsoft Clarity installation

- **Target:** `bonvallite/developer-portfolio` (Next.js), feature branch `feat/microsoft-clarity-zekmhvjftc-20261116`, Vercel project `developer-portfolio`, team `my-dojo`, intended public portfolio domains `jrvallite.com` and `www.jrvallite.com`.
- **Affected files:** `app/layout.tsx`, `tests/site-analytics.test.mjs`, `README.md`, `CHANGELOG.md`.
- **Change:** Added the owner's supplied Microsoft Clarity loader and public project ID `zekmhvjftc` using Next.js `Script` with `afterInteractive` from the shared root layout. Existing Vercel Analytics remains present. Added a small regression test for one script instance, the correct tag URL and project ID.
- **Reason:** Enable sitewide behaviour analytics for the developer portfolio without duplicating script injection across pages or blocking initial HTML.
- **Inline documentation and dependencies:** The root layout comments identify the loader's sitewide scope, public ID, and privacy/consent requirement. The README documents the loading strategy, how to avoid duplicate tags, and post-deployment verification.
- **Privacy boundary:** This change does not add a consent-management system, gate tracking on consent, or publish a privacy notice. Review the published notice and jurisdiction-specific consent requirements before interpreting visitor recordings.
- **Validation:** Source-level assertions and CI test added; verify GitHub Actions, Vercel preview/production build, live network request, and Clarity dashboard independently. Do not treat successful source writes as proof that tracking is active.
- **Recovery:** Revert the scoped layout, test and documentation changes if the tracker must be disabled; preserve the pre-change Vercel Analytics component.

## 2026-10-24 - Conversion journey case study and public carousel

- **Target:** `bonvallite/developer-portfolio`, Vercel `developer-portfolio` production, team `my-dojo`.
- **Affected files:** `app/conversion-audit/page.tsx`, `app/page.tsx`, `public/portfolio/shopify-conversion-journey.pdf`, `README.md`, `CHANGELOG.md`.
- **Change:** Expanded the existing conversion case study with the six-stage journey, Shopify Analytics, GA4, Clarity, source inspection, delivered improvements, developer-reported QA, and explicit open measurement items. Added a public nine-slide portrait PDF and a stable download link. Refreshed the homepage project summary.
- **Reason:** Show the progression from diagnosis to implementation and production validation for Shopify owners and hiring teams.
- **Publication:** Created a separate public PDF excluding internal conversion figures, traffic counts, and private audit attachments. No proprietary code, production IDs, or customer information added. Reported operational QA is distinct from portfolio checks and measured commercial uplift.
- **Inline documentation:** Added source comments documenting public PDF ownership, evidence provenance, backend rule boundaries, and alignment of the homepage, case study, and download.
- **Validation:** 104 JavaScript tests and 16 Python tests passed. Publication scan passed for 143 tracked files. TypeScript, Next.js production build, and Git whitespace checks passed. Built homepage, case-study route, and PDF returned HTTP 200. Case-study HTML contains the six-stage journey and download link, and served PDF bytes match the local nine-page public asset. PDF text bounds, internal-figure exclusions, and all rendered slides passed review. Browser/mobile visual checks remain pending because the browser binary download failed. Production status and remote saved-source checks follow publication.
- **Publication verification:** All five saved GitHub blobs match the intended files. Implementation commit `239c739e2fc592d722c17a87cdfdd3a0c9c9ddb0` deployed to production as `READY` in 43 seconds. Live case-study and PDF endpoints returned HTTP 200, and the PDF bytes match the checked asset. Cloud-browser desktop inspection confirmed the updated content and working journey anchor. Mobile visual checks remain pending. This documentation follow-up does not change the deployed UI or PDF.
- **Recovery:** Pre-change main commit `caf282f5114f8b5598be1917e99262181b2bd209`. Revert this scoped change to restore the prior case study.

## 2026-10-24 — Interactive CSS engineering lab

- **Target:** Personal `bonvallite/developer-portfolio` repository, `feature/interactive-css-lab-20261024`, preview route `/css-lab`.
- **Affected files:** `app/css-lab/page.tsx`, `app/css-lab/css-lab.module.css`, `lib/css-lab.mjs`, `tests/css-lab.test.mjs`, `docs/CSS_LAB.md`, `app/page.tsx`, `README.md`, `CHANGELOG.md`.
- **Change:** Authored a responsive, interactive HTML/CSS concept guide with 14 original explanatory notes, three browser experiments, and an eight-question self-test. Linked it from the portfolio homepage and added tests and architecture notes.
- **Reason:** Demonstrate front-end CSS understanding, responsive interface construction, and maintainable React UI state without reproducing an employment assessment.
- **Security:** No company-owned code, original assessment questions, user input uploads, external fonts or credentials are published.
- **Validation:** Unit, safety, type, build, and preview checks pending; do not infer production release from successful GitHub file writes.
- **Release:** Feature branch, review before production. Existing main not modified by these commits.

## 2026-10-23 — Downloadable resume PDF

- **Target:** `bonvallite/developer-portfolio`, `main`, connected to the Vercel `developer-portfolio` production project.
- **Affected files:** `public/Jomar-Vallite-Resume.pdf` (new), `app/page.tsx`, `app/experience/page.tsx`, `README.md`, `CHANGELOG.md`.
- **Change:** Published the owner's updated two-page 2026 resume as a static PDF at `/Jomar-Vallite-Resume.pdf`. Linked it from the homepage header navigation, the contact buttons and the top of the Experience page, and added it to the README. All links open in a new tab with `noopener noreferrer`.
- **Reason:** Give recruiters and clients a direct, stable resume download from both the live portfolio and the GitHub repository.
- **Content and privacy:** The PDF is the owner's own resume, prepared and approved by the owner. Its contact details (email, the WhatsApp number already linked in the contact section, GitHub, LinkedIn and portfolio URLs) were already public on this site. It names the owner's current employer and past clients as normal resume content; it contains no source code, credentials, customer data or store identifiers.
- **Maintenance:** To update the resume, replace `public/Jomar-Vallite-Resume.pdf` in place so every existing link keeps working.
- **Validation:** Recorded in the associated commit and deployment check.

## 2026-10-22 — Custom delivery app and CartonCloud integration portfolio

- **Target:** `bonvallite/developer-portfolio`, refresh branch `feature/cartoncloud-app-integration-refresh-20261022`, existing Next.js/Vercel portfolio.
- **Affected files:** `app/cartoncloud-integration/page.tsx`, `app/page.tsx`, `CARTONCLOUD_INTEGRATION.md`, `README.md`, `CHANGELOG.md`.
- **Change:** Added a dedicated case study and technical write-up that clearly distinguish the custom Cloudflare Worker delivery app built by the developer from the Shopify–CartonCloud API integration built by the same developer. Included a mobile-responsive conceptual architecture diagram with bidirectional data exchange and a separately described return path to Shopify order metafields, delivery estimates and fulfilment events. Added the project to the existing homepage and README; documented responsibilities and evidence boundaries in inline source comments.
- **Reason:** Present both custom app development and cross-platform API integration skills without misrepresenting a Shopify App Store listing, directly connecting unrelated services, or publishing employer source or private order data.
- **Validation:** Original PR #20's preceding version passed a GitHub Actions run and Vercel preview. That PR later could not merge because of conflicts with newer `main`; this refresh was recreated from the current main with file-by-file updates rather than overwriting intervening work. The refreshed branch's CI, safety checks and preview must pass before publication. No public production outcome is assumed by this entry.
- **Scope:** Portfolio documentation and UI only, not a Shopify theme, CartonCloud configuration, live Worker, customer orders or production integration.

## 2026-10-22 — Documentation as an engineering standard

- **Target:** `bonvallite/developer-portfolio`, Next.js portfolio for the existing Vercel project.
- **Affected files:** `ENGINEERING_STANDARDS.md`, `CONTRIBUTING.md`, `.github/pull_request_template.md`, `CHANGELOG.md`, `README.md`, `PORTFOLIO_INDEX.md`, `app/page.tsx`, `app/engineering-standards/page.tsx`, `app/globals.css`.
- **Change:** Added a public engineering-standard page, linked it from the homepage quality and skills sections, and documented the read-first, inline-documentation, changelog, validation and handover process. Added a reusable change record and PR checklist. Updated inline source comments for the new presentation and its dependencies.
- **Reason:** Make maintainability and traceability visible as essential parts of delivery, and give future changes an explicit documentation standard.
- **Validation:** Publication scan passed for 122 tracked files; 101 JavaScript tests and five Python tests passed; TypeScript checking, Next.js production build and Git whitespace checks passed. The built homepage and new route returned HTTP 200. Chromium checks at 1440px and 390px confirmed six standard cards, no horizontal overflow, a working homepage-to-standard link and no page exceptions or server errors. Desktop and mobile renders were visually reviewed. React review confirmed a static server component, stable list keys, decorative icon labels, semantic headings and scoped responsive CSS. Remote CI and release evidence are recorded in the associated pull request and deployment.
- **Scope:** The public example is fictional. Production Shopify theme source and private audit records are kept in their private systems. This entry does not certify the completeness of historical theme documentation.

## 2026-10-22 — Google Developer profile contact link

- **Target:** `bonvallite/developer-portfolio`, `main` branch, Vercel `developer-portfolio` project.
- **Affected files:** `app/page.tsx`, `README.md`, `CHANGELOG.md`.
- **Change:** Added `https://g.dev/bonvallite` to the portfolio contact buttons alongside the existing GitHub, LinkedIn and email links; documented the link and inline external-link safeguards.
- **Reason:** Make the owner's public Google Developer profile accessible from the portfolio.
- **Validation:** Confirmed the original contact markup, added a unique HTTPS URL with `target="_blank"` and `rel="noopener noreferrer"`, and preserved the existing contact links. Remote saved-file check and deployment status are separate follow-up checks, not a claim of a completed browser test.
- **Release:** Committed to `main`; Vercel production deployment status to be confirmed.

## 2026-10-22 — Wikipedia contributor profile

- **Target:** `bonvallite/developer-portfolio` on `main`, connected to the Vercel portfolio project.
- **Affected files:** `app/page.tsx`, `README.md`, `CHANGELOG.md`.
- **Change:** Added a Wikipedia contributor button linking to the public `Special:Contributions/Bonvallite` page, beside the Google Developer profile button. Existing social and contact links were preserved.
- **Reason:** Surface Wikipedia editing contributions as part of the portfolio's public professional presence, without asserting editor status, edit counts or article authorship beyond the linked history.
- **Inline documentation:** Existing contact-section comment documents public external destinations, independent ownership, and safe new-tab link attributes.
- **Validation:** Checked source before editing, used the supplied HTTPS URL and `noopener noreferrer`. Saved-file verification and deployed-site testing to be recorded separately; no build or browser test claimed at this stage.
- **Release:** Main branch commit; production deployment verification pending.

## 2026-10-22 — Cybersecurity: Foundation of CERT Operations attendance training

- **Target:** `bonvallite/developer-portfolio`, `main` branch, Vercel `developer-portfolio` (production).
- **Affected files:** `app/page.tsx`, `app/experience/page.tsx`, `app/globals.css`, `README.md`, `CHANGELOG.md`.
- **Change:** Added a responsive homepage cybersecurity training card and a detailed Experience-page record for the 12-hour Foundations of CERT Operations course attended 5–6 December 2023. The public heading uses the owner's requested title “Cybersecurity: Foundation of CERT Operations”. Clearly identified the evidence as a certificate of attendance, not an accredited professional certification; provided the organiser, training dates and evidence limitations.
- **Why:** Include verifiable professional development in cybersecurity without overstating the credential.
- **Documentation:** Updated inline JSX comments describing evidence provenance and public-document privacy, maintained responsive CSS commentary, and updated the README. The signed 2023 source PDF is deliberately not distributed publicly because it contains an issuer's digital signature.
- **Validation:** Inspected the supplied single-page certificate and the existing repository changelog, code, CSS comments, and conventions. Re-fetched all five committed files and confirmed both the homepage and Experience sections, supporting CSS, readme entry, and changelog were saved; verified the title, course name, December 2023 dates, 12-hour duration, issuer and attendance wording. Vercel's production build was building at the time of this record; this does not claim a completed TypeScript/build/browser test.
- **Pending checks:** Confirm Vercel production deployment reaches READY, then verify `/#certifications` and `/experience#training` at desktop and mobile sizes. Browser/mobile rendering remains unverified.
- **Release:** Changes committed directly on `main` to trigger the project's Git-linked production deployment; final deployment status must be checked.


## 2026-10-22 — Undersea cable cybersecurity session portfolio entry

- **Target:** `bonvallite/developer-portfolio`, `main`, connected to the Vercel `developer-portfolio` production project.
- **Files:** `app/page.tsx`, `app/experience/page.tsx`, `app/globals.css`, `README.md`, `CHANGELOG.md`.
- **Change:** Added a second cybersecurity/professional-development card, linked to `/experience#undersea-cables-session`, for “No Fiber, No Cyber: Safeguarding the World's Undersea Cables”. Summarised the U.S.–Philippines Joint Cybersecurity Working Group and APTelecom announcement, Ortigas location, Thursday 16 November (2–4 p.m. Philippine Time), undersea cable security/maintenance focus, speakers Phillip Nervig and Eric Handa, and moderator John Garrity. Reworded the section intro so the announcement is not mislabelled as formal training.
- **Why:** Include the owner's requested cybersecurity industry-session reference alongside the separately supported CERT training.
- **Evidence and limitations:** Input was an invitation/announcement, **not evidence that the owner attended**. The year was absent from the source (Thursday 16 November aligns with 2023, but this inferred year is intentionally not presented as verified). No certificate or attendance claim is made.
- **Inline documentation:** Updated home and Experience JSX comments on evidence boundaries; updated shared CSS comment and documented card spacing; updated README.
- **Validation:** Reviewed existing source, comments, engineering standards and prior changelog before editing. Checked exact provided names, title, time and location against user-supplied announcement. Remote re-read of saved files and deployment checks pending at the moment of this entry; no build or browser test is asserted.
- **Release:** Saved on `main`; verify Git-linked Vercel production deployment, page rendering and GitHub checks.


## 2026-10-22 — Final deployment and source verification

- **Target:** Vercel `developer-portfolio` production, GitHub `bonvallite/developer-portfolio` `main`.
- **Scope:** Verify the Google Developer and Wikipedia links, DICT Foundations of CERT Operations attendance card, and undersea cable security session entry shipped in the recent commits.
- **Files checked:** `app/page.tsx`, `app/experience/page.tsx`, `app/globals.css`, `README.md`, `CHANGELOG.md`.
- **Source verification:** Re-fetched all five saved files. Confirmed both profile links, the CERT training card/details, the undersea cable event/details, responsive card styles, explanatory JSX/CSS comments, and written records are present. The event remains explicitly invitation-based and does not claim attendance.
- **Deployment verification:** Vercel reported the latest production deployment of commit `618894a1e9cfc09284dfda967a709f19c77accf9` as `READY`. GitHub's Vercel status check for that commit reported `success`.
- **Limitations:** Live authenticated HTML retrieval failed with a Vercel 403 access error at the deployment alias/protection bypass; a separate public web fetch also could not access those routes. Therefore actual browser rendering, link clicks, mobile layouts, and runtime errors are **not independently verified**. No local TypeScript/test/build run was performed during this final pass. Production readiness is based on Vercel's deployment status, not a visual QA claim.
- **Release:** This documentation-only change is committed to `main`, triggering another Vercel production deployment. Check the newest deployment's status separately; the prior known-good build is the commit above.


## 2026-10-22 — Community involvement and running section

- **Target:** `bonvallite/developer-portfolio`, Git-linked Vercel production site.
- **Affected files:** `app/page.tsx`, `app/globals.css`, `README.md`, `CHANGELOG.md`.
- **Change:** Added a responsive Beyond the Code homepage section documenting self-reported volunteering with DEVCON, community outreach and medical missions, plus an active running lifestyle. The accompanying original photos were provided by the owner but are **not yet published** because permanent binary asset upload to the connected repository was unavailable in this session.
- **Why:** Present the owner's community contribution and work–life balance without inventing volunteer roles, specific race outcomes or unverified sporting achievements.
- **Inline documentation:** The homepage comment separates owner-provided claims from photographic evidence. The CSS comment documents responsive layout and deliberately absent photo URLs.
- **Validation:** Inspected existing source, README, changelog and CSS before editing; preserved original sections and inserted new markup/styles. Saved-file re-read, Vercel build results and browser QA to be checked separately. No image upload, asset deployment or visual QA is claimed.
- **Pending:** Upload all six user-supplied original photographs to durable project image hosting, display them across hero, About and personal-interest sections with responsive sizing and accessible alt text, then test desktop and mobile. Do not use expiring Canva preview URLs as permanent site assets.

## 2026-10-22 — Publish six original portfolio photographs

- **Target:** `bonvallite/developer-portfolio`, Git-linked Vercel production site.
- **Affected files:** `public/photos/jomar-studio-portrait.jpg`, `public/photos/jomar-working-laptop.jpg`, `public/photos/jomar-with-laptop.jpg`, `public/photos/jomar-running-event.jpg`, `public/photos/jomar-road-running.jpg`, `public/photos/jomar-running-medal.jpg`, `app/page.tsx`, `app/experience/page.tsx`, `app/globals.css`, `README.md`, and `CHANGELOG.md`.
- **Change:** Uploaded all six user-provided photographs as size-optimised, metadata-stripped first-party JPEG assets. Integrated portraits into the homepage hero, About, and Experience, plus running and medal photography into Beyond the Code. Added responsive styling, alt text, explicit dimensions and lazy loading outside the primary hero.
- **Why:** Show the owner's genuine professional and personal photography in place of absent images or AI-generated substitutes, while limiting bandwidth and layout shift.
- **Documentation:** Reconciled outdated README image-upload blocker; updated inline JSX comments and CSS comments describing purpose, asset provenance, responsive crops and image dependencies.
- **Validation:** Compared staged image dimensions and SHA-256 digests against generated web derivatives. Uploaded and received a unique Git blob SHA for each image. Verified all six `Image` source paths are present in the code and that the exact six blob paths are included in the commit tree; re-read and external build verification are to be checked after deployment.
- **Remaining QA:** Check actual deployment status, browser image loads, 390px and desktop crops, and any layout overflow. Do not claim these tests before execution.


## 2026-10-22 — Photo publication verification

- **Target:** Production Vercel `developer-portfolio`; deployed photo integration commit `04be2aa39138c9dc8a6eea26b50c9c5a7c9895d8`.
- **Files:** `public/photos/` (all six image files), `app/page.tsx`, `app/experience/page.tsx`, `app/globals.css`, `README.md`, `CHANGELOG.md`.
- **Saved-source validation:** Re-read all six GitHub image paths and confirmed their blob SHAs match the committed asset references. Confirmed the current `main` branch points to the photo integration commit. Verified each optimised source image opens and has no EXIF metadata.
- **Production HTTP validation:** Vercel reported photo integration commit `READY`. Public `/` and `/experience` returned HTTP 200 with the expected alt text and photo references. Each of the six `/photos/*.jpg` endpoints returned HTTP 200 with `image/jpeg` and the expected file byte length. Next.js's `/_next/image` optimisation returned HTTP 200 and `image/jpeg` for the hero image.
- **Outstanding:** Actual browser screenshots, interactive image-lightbox checks (none added), and desktop/mobile visual crop inspection have **not** been performed. Responsive CSS and image `sizes` have been reviewed in source, not yet visually certified.
- **Documentation and release:** Added this follow-up evidence to avoid claiming visual checks that were not carried out. This documentation-only commit may trigger a further Vercel Git-linked production deployment.

## 2026-10-23 — Selected JRV code favicon

- **Target:** `bonvallite/developer-portfolio`, Next.js App Router, GitHub `main`, connected Vercel `developer-portfolio` production project.
- **Affected files:** `app/icon.svg` (new), `app/layout.tsx`, `README.md`, `CHANGELOG.md`.
- **Change:** Published the user's chosen option 6, the bright cyan `{JRV}` code monogram on a dark-blue rounded square, as a self-contained 64 × 64 raster-derived SVG favicon at `app/icon.svg`. Next.js automatically links this file as the site icon. No `app/favicon.ico` previously existed.
- **Reason:** Personalise the browser tab and bookmarks with the approved developer identity without depending on an external image service.
- **Inline documentation:** Added a Next.js file-convention comment beside `metadata` in `app/layout.tsx` to prevent conflicting icon declarations. Added asset provenance, sizing, update guidance and testing expectations in the README.
- **Validation performed:** Confirmed the image asset's original pixels and the selected logo visually; created a compressed, square derivative. Rendered a local SVG-embedded image to confirm the approach works, then confirmed GitHub accepted `app/icon.svg`, and re-read it to check the committed file. Checked that `app/favicon.ico`, `app/icon.png`, and `public/favicon.ico` were absent before adding the new icon.
- **Remaining validation:** Confirm the latest Vercel Git-linked production deployment reaches `READY` with successful check; check that the homepage links to the icon and that `/icon.svg` returns valid SVG. Actual browser 16 × 16 and 32 × 32 favicons across browsers remain pending unless separately verified.
- **Release and rollback:** Committed to `main` for automatic Vercel production deployment. Revert these commits to restore the previous no-custom-favicon state.
 

## 2026-10-23 — Favicon encoded-image correction

- **Target:** `bonvallite/developer-portfolio`, Next.js App Router, `main` branch, Vercel `developer-portfolio`.
- **Files:** `app/icon.svg`, `README.md`, `CHANGELOG.md`; previous `app/layout.tsx` inline documentation remains applicable.
- **Correction:** The first SVG favicon committed on 23 October embedded a malformed JPEG and could not be decoded reliably. Replaced its embedded image with a verified 64 × 64 pixel palette-optimised PNG derivative of the actual selected cyan `{JRV}` icon, keeping the same `app/icon.svg` path, accessible title and self-contained SVG metadata.
- **Why:** A successful Git deployment alone does not prove image bytes are valid or that a browser will render a favicon.
- **Validation:** Decoded and visually inspected the replacement PNG, re-fetched the exact GitHub-saved `app/icon.svg` file, extracted its `data:image/png;base64` payload and verified it decoded as the intended `{JRV}` logo. The image is self-contained with no external dependency. The source code comment and README remain aligned with the change.
- **Pending:** Check Vercel production deployment for the corrected commit and HTTP responses of `/icon.svg` and homepage; check actual Chrome/Edge tab display and cache refresh. Do not claim browser confirmation until actually exercised.
- **Release and recovery:** Corrective commit `b14e6eaf6c18d6e2f914e5b71a4ee766c866d5f5`, followed by documentation commits on `main`. Roll back to earlier no-custom-icon commit if required.

## 2026-10-24 — Brand-aligned JRV favicon palette

- **Target:** `bonvallite/developer-portfolio` (Next.js App Router), GitHub `main`, Vercel project `developer-portfolio` (ID `prj_sAyVySdCHlqUTAasaGh1FyYkk8MY`).
- **Affected files:** `app/icon.svg`, `app/layout.tsx`, `README.md`, `CHANGELOG.md`. No Shopify theme files changed.
- **Change:** Retained the owner-approved option 6 `{JRV}` monogram and its original indexed 64 × 64 pixel positions. Recoloured only the embedded PNG palette from bright cyan/navy to warm portfolio gold `#D9B47C`, bronze highlights and charcoal `#0B0E12`. Added an indexed PNG `tRNS` transparency chunk to remove the former near-white outside corners while preserving the rounded logo. Maintained the existing `app/icon.svg` Next.js automatic favicon route and accessible title.
- **Reason:** Align the favicon with the site's charcoal and gold design system without replacing the approved graphic or adding another favicon source.
- **Inline documentation:** Added an SVG XML comment describing palette provenance, corner alpha and automatic file convention. Updated the adjacent `app/layout.tsx` comment, README favicon documentation, and validation instructions. No outdated cyan-colour claim remains in the current README.
- **Validation actually performed:** Read the existing repository favicon changelog, README, layout comments, CSS brand palette and icon source. Decoded the original indexed PNG palette, generated and visually inspected a gold recolour, preserved the original compressed image data, verified CRC-32 checksums of each generated PNG chunk (`IHDR`, `PLTE`, `tRNS`, `IDAT`, `IEND`), and confirmed the output stays 64 × 64 with no external asset dependencies. GitHub commits accepted the SVG and documentation edits.
- **Saved-source and production verification:** Re-fetched `app/icon.svg`, `app/layout.tsx`, `README.md` and `CHANGELOG.md` from GitHub and confirmed all changes and inline documentation persisted. Vercel reported the favicon-source commit `8af75e066dcca35c5584dea25674aa71359d5d00` as production `READY`. Vercel's authenticated fetch returned HTTP 200 for both the live homepage and `/icon.svg`. The homepage emitted a `rel="icon"` link to `/icon.svg?35f78a7650c66e23`, and the icon response contained the expected gold-and-charcoal SVG source with transparent corner PNG data. This validates deployment and routing, not visual browser-tab rendering.
- **Pending visual QA:** Inspect the favicon in actual Chrome/Edge tabs and bookmarks at 16 × 16 and 32 × 32 on light/dark browser UI, including cache-refresh behaviour. The 64 × 64 original and recoloured artwork were visually compared; physical/browser favicon tests were not performed.
- **Release and recovery:** GitHub `main` triggers production deployment automatically. Previous cyan/navy icon may be restored from its pre-change Git commit; new colour change is limited to the favicon and its documentation.

## 2026-11-29 - Actual Shopify reference explorer candidate (PR #110)
- Files: app/theme-engineering/ReferenceExplorer.tsx, page.tsx, EngineeringLab.tsx, theme-engineering.css, route README, docs/JRV_DESIGN_SYSTEM.md, CHANGELOG.md.
- Build-time allowlisted original source files replace no existing simulations; navigation and existing JRV styling retained. Initial reference Theme Check run 46219468771 passed; current build/browser validation pending. No production merge.

## 2026-11-29 - Reference execution trace (PR #110)
- Files: ReferenceExplorer.tsx, theme-engineering.css, route README, design system guide, CHANGELOG.md.
- Added seven-stage optional GSAP trace with manual navigation, stop, reduced-motion shortcut and actual source line anchors. No Liquid execution or palette changes. Exact-head validation pending.

## 2026-11-29 - Reference explorer regression QA (PR #110)
- Files: tests/theme-engineering/browser-qa.mjs, route README, CHANGELOG.md.
- Run 46220065209 build passed; browser failed on ambiguous .te-lab selector. Check both palettes and add exact source, keyboard, highlight, replay and stop assertions. Theme Check run 46220065129 passed. New CI pending; no production merge.

## 2026-11-29 - Theme engineering discoverability candidate
- Files: app/sitemap.ts, app/theme-engineering/page.tsx, app/shopify-developer/page.tsx, CHANGELOG.md.
- Include published theme engineering in production sitemap, align preview noindex and route-specific social metadata, and link from Shopify developer evidence. Preserve existing links and visual design. Source review performed; build, rendered metadata and sitemap validation pending. No production merge.

## 2026-11-29 - Shopify development service expansion (PR #111)
- Files: app/shopify-developer/page.tsx, CHANGELOG.md.
- Expanded merchant-editable architecture, product and collection engineering, premium theme upgrades and documented handover. Reused shared service layout and existing evidence and enquiry links; no tracking or palette changes. Source review performed; CI and visual QA pending.

## 2026-11-29 - Homepage client journey (PR #111)
- Files: app/page.tsx, CHANGELOG.md.
- Primary hero CTA points to existing enquiry composer; secondary retains work exploration and resume remains in navigation. Added source-backed theme feature using existing lab layout, preserving four flagship projects, eleven storefront references, existing labs, motion and consent. Updated service summary and inline comments. Source review performed; CI and responsive QA pending.

## 2026-11-29 - Service evidence navigation (PR #111)
- Files: app/ecommerce-management/page.tsx, app/shopify-cro/page.tsx, app/shopify-app-development/page.tsx, app/components/ServicePage.tsx, app/theme-engineering/EngineeringLab.tsx, CHANGELOG.md.
- Added relevant published evidence links, descriptive link text, related-service navigation excluding self, and theme showcase return link. Existing enquiry routes and evidence retained. Source review performed; rendered link and regression validation pending.

## 2026-11-29 - Project enquiry guidance (PR #111)
- Files: app/components/LeadComposer.tsx, app/components/ServicePage.tsx, CHANGELOG.md.
- Added optional scope, public URL, timeline and budget prompts; isolated local project/hiring drafts; accessible guidance and character count; clarified email handoff and added service-to-composer link. Fixed DOM mailto fallback and consent markers retained; no database, network submission or new analytics. Source review performed; browser and privacy regression validation pending.

## 2026-11-29 - Semantic service discoverability (PR #111)
- Files: app/components/ServicePage.tsx, app/page.tsx, app/theme-engineering/page.tsx, CHANGELOG.md.
- Added stable WebSite/WebPage/Service identifiers, visible capability descriptions, related evidence URLs and showcase-to-service relationship. No fabricated provider identity, reviews, prices or ranking claims. Existing robots policy retained; no crawler-specific permissions changed. Source review performed; rendered JSON-LD and crawl validation pending.

## 2026-11-29 - Acquisition regression QA (PR #111)
- Files: app/theme-engineering/page.tsx, tests/theme-engineering/browser-qa.mjs, CHANGELOG.md.
- Portfolio checks run 46229050435 failed because the existing source guard expects whitespace after canonical colon. Aligned metadata formatting without weakening guard. Added rendered service canonical/schema/navigation, homepage feature, responsive overflow and isolated enquiry draft checks. New CI pending; no production merge.

## 2026-11-29 - Acquisition QA follow-up (PR #111)
- Run 46231314369 passed expanded browser QA; run 46231314311 passed SEO and publication safety but 258/259 unit tests passed. Updated tests/cinematic-home.test.mjs to assert intentional project-first CTA targets and preserved résumé navigation/hiring access rather than retired hero label. No production code changed. Rerun pending.

## 2026-11-29 - Rendered SEO regression follow-up (PR #111)
- Run 46231606755 passed unit tests, Python, TypeScript and production build; rendered SEO failed on retired service title. Updated tests/seo-rendered-metadata.mjs to assert new title and theme showcase metadata/sitemap while retaining snippet, canonical and privacy guards. Preview 67895bf READY; rerun pending. No production code changed.

## 2026-11-29 - GSAP homepage CTA regression correction (PR #111)
- **Files:** tests/gsap-hero-browser-qa.mjs, CHANGELOG.md.
- **Why:** Portfolio checks run 46231787928 passed source/build/rendered SEO checks but failed browser QA at the obsolete one-contact-link assertion; Theme engineering browser QA run 46231788017 passed. The project-first hero intentionally has two contact links. Assert each scoped accessible name, destination and visibility, both contact links, the hiring link and unique in-page targets at both motion presets. Keep all existing GSAP transform cleanup, visibility, overflow and browser exception checks. No production application code or design changes.
- **Validation:** verified previous job conclusions and source markup against c5a138c; new exact-head CI and browser validation pending. No merge or production deployment authorised.

## 2026-11-29 - Metadata and sitemap consistency
- Files: app/resume/layout.tsx, app/projects/storefront-engineering/layout.tsx, app/sitemap.ts, tests/seo-rendered-metadata.mjs, CHANGELOG.md.
- Remove duplicate JRV title suffixes by inheriting root template; include explicitly indexable storefront case study in sitemap. Preserve résumé noindex/nofollow/noarchive and canonical policy. Add rendered title, sitemap and privacy regression assertions.
- Validation: source inspection against production release PR #111; CI and preview validation pending. No production deployment.

## 2026-11-29 — Shared service deliverables and Shopify development candidate
- Branch: feat/service-deliverables. Files: app/components/ServicePage.tsx, app/components/cinematic-service.css, app/shopify-developer/page.tsx, docs/JRV_DESIGN_SYSTEM.md, CHANGELOG.md.
- Add optional merchant challenges, scoped deliverables and native FAQ sections; populate Shopify development with merchant editing, Figma implementation, premium theme upgrades and documented release guidance. Reuse existing cards and canonical JRV tokens; preserve metadata, evidence, contact and consent behaviour. No Shopify theme or production changes.
- Validation: source and design guide reviewed; build, browser and accessibility QA pending.

## 2026-11-29 — Custom Shopify app and API service expansion
- Branch: feat/service-deliverables. File: app/shopify-app-development/page.tsx.
- Added merchant integration challenges, scoped architecture/application/security/handover deliverables and five operational FAQs. Covers idempotency, retries, monitoring, data contracts, permissions and third-party availability without claiming guaranteed real-time processing or public App Store publication.
- Reuses optional server-rendered ServicePage sections, native FAQ styling and existing technical evidence; canonical, contact, consent and related-service routes unchanged. Inline documentation updated. No Shopify production system changed.
- Validation: reviewed source and committed new content; exact-head CI, preview and responsive browser checks pending.

## 2026-11-29 — Ecommerce management service expansion
- Branch: feat/service-deliverables. File: app/ecommerce-management/page.tsx.
- Added four merchant challenges, four scoped deliverables and five FAQs covering catalogue quality, seasonal campaigns, analytics reconciliation, Shopify B2B, subscriptions and operational handover.
- Clarified that plan/app entitlements, data quality and external conditions constrain outcomes; no guaranteed revenue uplift. Existing metadata, technical evidence, merchant/hiring contact paths and privacy behaviour preserved. Inline documentation updated.
- Validation: reviewed existing source and committed changes; exact-head CI, preview, responsive and accessibility QA pending. No Shopify theme or portfolio production deployment.

## 2026-11-29 — Shopify conversion optimisation service expansion
- Branch: feat/service-deliverables. File: app/shopify-cro/page.tsx.
- Added four conversion challenges, four scoped audit/specification/measurement deliverables and five FAQs covering GA4 and Shopify differences, checkout entitlement constraints, testing suitability and mobile UX.
- Clarified hypothesis versus observed outcomes and avoided uplift guarantees. Existing metadata, four evidence links, merchant/hiring contact and privacy paths retained. Inline documentation updated.
- Validation: source review and committed content; exact-head build, browser, accessibility and preview validation pending. No production deployment.

## 2026-11-29 — PR #114 targeted service regression tests
- Added tests/service-expansion.test.mjs to assert four challenges, four deliverables and five FAQs per service page, shared section labels, native disclosure semantics, canonical metadata, contact intent markers and focus styles.
- Validation: GitHub Actions run 46255888369 succeeded, including Node tests, TypeScript, production build, rendered SEO and existing browser QA; Vercel preview dpl_D2zaC5Vi3TTR94zxq5KVuU3t4Awy READY for c2d2e1f. Targeted live FAQ keyboard/visual QA not yet performed. No production changes.

## 2026-11-29 — PR #114 production release and live browser validation
- Scope: portfolio service routes `/shopify-developer`, `/shopify-app-development`, `/ecommerce-management`, `/shopify-cro`. Documentation-only follow-up; no Shopify theme or storefront edits.
- Release: PR #114 merged to `main` as `e49c637f20e2931cd459595ef4569477ea49cadb`; Vercel production deployment `dpl_8ptQdp8SntZhBavkuDfQN898UsDe` READY, with `www.jrvallite.com` and `jrvallite.com` assigned and no alias errors.
- Browser validation: Playwright Chromium on the production domain, 4 routes x 3 viewports (1440x900, 390x844, 320x700), 12/12 HTTP 200; five FAQs per page, Enter open/close and Space open, focus outline, expected service section headings and canonical URLs, no document-width horizontal overflow or uncaught page errors in these checks.
- Additional mobile checks: 4/4 routes have project/hiring mailto contact links to the expected address, a privacy link, one H1, non-empty links, and FAQ summary hit areas at least 56 px high.
- Limitations: browser checks were automated sampling, not a manual visual-design comparison, exhaustive assistive-technology audit, or external-link fulfilment test. Prior source-level and CI checks were passed before merge. Full evidence and scope: `docs/releases/pr-114-production-qa-2026-11-29.md`.
