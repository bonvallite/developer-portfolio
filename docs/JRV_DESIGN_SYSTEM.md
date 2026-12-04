# JRV Design System

**Maintained document:** `docs/JRV_DESIGN_SYSTEM.md`  
**Version:** 1.15 (GSAP animations and diagrams published), updated 26 November 2026; v1.14 and earlier releases remain published  
**Repository:** `bonvallite/developer-portfolio`  
**Release status:** Published on `jrvallite.com`. **PR #106 merged 26 November 2026 as `7ec6d0c3bc74142b091859b96675b162bcfc1933`**, following approval of reviewed source `1c91d931cefe2672db5eb54fc2461a2a19e8f4a5`. [GitHub Actions 45782301947](https://github.com/bonvallite/developer-portfolio/actions/runs/45782301947) passed source, TypeScript/build/SEO, and all Chrome desktop/mobile browser tests, including GSAP diagram/reduced-motion checks; exact-head Vercel preview `dpl_4VysrqHHS8Bi4G4h45Gi9WVTQguF` was READY. Production `dpl_3vENrX4TXaUPDbVqMj9K3sXWGsnk` became READY with both `www.jrvallite.com` and `jrvallite.com` assigned. This adds scoped decorative motion and four interactive engineering diagrams without changing the ten JRV colour tokens, consent defaults, client data, production Shopify themes, Workers, GTM/GA4, or email systems. **Prior release history:** **PR #103 merged 23 November 2026 as `ae92409dda03541da0303552e228e4363113bf94`**, following owner approval of candidate `78b15a1be7179ad1716b88db0e94f7f24d4e1f04`. [GitHub Actions 45100658874](https://github.com/bonvallite/developer-portfolio/actions/runs/45100658874) passed `validate` and full desktop/mobile Chrome suites, including first-visit privacy accessibility at 320/390/768/1366px and visual screenshot review. Vercel preview `dpl_FVu6qw5M86JCfTPshev6roeKcDTR` READY. Production deployment `dpl_6HpFimqrgbTKW8tJi6oavZ1cnGWf` confirmed READY at the matching merge SHA with both `www.jrvallite.com` and `jrvallite.com` assigned; post-merge source validation [GitHub Actions 45103204365](https://github.com/bonvallite/developer-portfolio/actions/runs/45103204365) passed. The privacy notice now appears in normal mobile document flow; the redundant floating settings pill hides only while the panel is expanded, returning when closed. No consent opt-in defaults, approved JRV tokens, favicon, real email delivery, GTM/GA4, or Shopify/Worker settings changed. **Earlier release history:** **PR #102 merged 23 November 2026 as `ba78cd8ae6688e06411d965428deef490899ba84`** after reviewed candidate `b8fdc07277d84f6ca70d6703ab4f7172d5f2bf07` passed [GitHub Actions 45096347418](https://github.com/bonvallite/developer-portfolio/actions/runs/45096347418), including full desktop/mobile browser QA. Vercel production `dpl_8biWWYLeNYHi4n7txq9KmuVdF47X` became READY with both www and apex aliases. The v1.13 change separates the two enquiry intents and improves responsive contact choices, without changing any JRV colour tokens, favicon, actual mail delivery, Shopify apps or analytics configuration.  **PR #101 merged 23 November 2026 as `7ec0548e5b1837145f067c902cbfe660e7fe5d15`.** GitHub Actions `45084247730` passed both `validate` and full desktop/mobile browser QA on candidate `4aa0db4`; Vercel production `dpl_6FQT6JQ68gHQYg1BxrhNNMByaBs4` READY with both www and apex aliases. The changes are first-party-only captures, readable shipping architecture, social image and broader regression coverage; screenshots cannot prove client endorsement or present-day appearance.  The existing storefront gallery and design system v1.6 were published through PR #96 (merge `2c95f43c`). **PR #100 was approved and merged 23 November 2026 as `d8d2df7c9a6ddaf9551a7e2d2f8c3d052b6fe287`.** Vercel production deployment `dpl_31QnTs1A9tFqJ1gxdtiGLyqTUT45` READY. Both www and apex domains are configured for this project. Production HTTP checks confirmed the homepage, new engineering route, previous CartonCloud route and sitemap; Chrome unit and responsive checks passed on source `ae4e1b2` in [GitHub Actions 45075036701](https://github.com/bonvallite/developer-portfolio/actions/runs/45075036701), and post-merge source validation passed in run 45081426570. These checks do not prove merchant notification delivery, external search indexing, individual client contribution rights or live third-party API operation.

This is the permanent design reference for **future JRV portfolio UI, styling, branding, component, and favicon changes**. Update this document when the design system changes. Do not create a new date-stamped palette file as a substitute for updating this guide.

**Scope:** JRV portfolio only. Peter Augustus Shopify themes have a separate brand, private codebase, and `pa-theme-changelog`. Never apply JRV colours to those themes merely because they appear here.

## Canonical palette and source of truth

The `:root` CSS custom properties in `app/globals.css` are the **runtime source of truth**. The table below is the **human-readable source of truth**. Both must match in the same commit. `tests/portfolio-palette.test.mjs` checks the synchronisation.

| CSS token | HEX | Purpose |
| --- | --- | --- |
| `--jrv-bg` | `#0B1419` | Obsidian page background, dark text on primary actions |
| `--jrv-surface` | `#122B34` | Cards, surface panels, navigation and system diagrams |
| `--jrv-teal` | `#38C7BC` | Electric teal: system progress, technical highlights, hyperlinks |
| `--jrv-teal-light` | `#8CE3DA` | Light teal: secondary emphasis and hover states |
| `--jrv-ember` | `#F28C52` | Ember orange: primary CTAs, active decisions |
| `--jrv-ember-light` | `#FFB58B` | Light Ember: primary hover and elevated action states |
| `--jrv-fg` | `#EAF4F3` | Primary text on dark backgrounds |
| `--jrv-muted` | `#A9C1C3` | Secondary text and supporting details |
| `--jrv-border` | `#365B63` | Borders, dividers, secondary button outlines |
| `--jrv-focus` | `#F28C52` | Visible keyboard focus indicator |

**Supporting route-specific shades:** The cinematic homepage also uses approved hover Ember `#FFAB79`. The light editorial demo uses cool paper `#EDF6F4` and dark teal `#102B35`. These are scoped supporting values, not alternative primary brand colours. Reuse `var(--jrv-*)` where possible.

**3 December 2026 foundation candidate:** The homepage inherits canonical root tokens rather than redeclaring them. Its paper alias references `--jrv-fg`; the existing homepage border shade `#31505A` is scoped as `--jrv-home-border` and does not override the shared `--jrv-border` inherited by nested components. Homepage keyboard focus uses `--jrv-focus`. No root token values changed. See [Modern Web Guidance CSS architecture](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/css/css.md). Browser verification pending.

## Styling rules

1. **Backgrounds and typography:** Use Obsidian, deep teal panels and readable light text on dark pages. Avoid arbitrary gold/bronze as JRV brand accents.
2. **Navigation, systems, and evidence:** Use teal for technical connections, selected system states, progress and links.
3. **Conversion actions:** Use Ember for primary buttons and conspicuous decision actions. The documented light-Ember hover state is equally valid; do not treat pointer hover as a palette inconsistency.
4. **Keyboard and mobile:** Visible focus, text contrast, 44px touch targets where applicable, reduced motion, and responsive layouts take priority over decorative styling. Colour alone must not convey state.
5. **Operational status:** Real errors and warnings must remain distinguishable from healthy/success states. Do not recolour an error as positive teal just for uniformity.
6. **Intentional light contexts:** The standalone editorial storefront is a **light ecommerce design demonstration**, not a dark portfolio page. ATS résumé uses plain white print paper; Classic uses a deep-teal masthead and Ember trim. Keep both PDF and Word downloads readable. Do not recolour user-provided photography.
7. **Brand mark:** Keep the owner-approved 64×64 indexed `{JRV}` artwork. A palette edit must preserve the approved shape, pixel indices, and corner transparency; verify PNG checksums, 16px/32px appearance, and the rendered icon.
8. **Case-study endings and conversion:** After demonstrating a technical system, explain what the implementation must validate, then offer a direct project-enquiry path and a separate hiring/experience path. Use route-scoped Ember/Teal controls, visible focus and mobile-sized targets. Do not imply that fictional calculations demonstrate measured commercial results or submit personal details to a new form.
9. **Homepage audience routing:** Give ecommerce businesses and hiring teams clear, distinct first-screen paths. Link to existing direct-contact and experience routes, preserve visible case-study exploration and résumé choices, and avoid inventing outcomes, new forms, or visitor tracking. Both choices need a visible keyboard focus state and at least 44px touch height; on phones they should stack rather than clip.
10. **Project-page identity:** All flagship engineering demos retain Obsidian backgrounds (`#0B1419`), Electric Teal (`#38C7BC`) to communicate systems, and Ember (`#F28C52`) for actions. Shared legacy `.flow-page` backgrounds and the experience gallery now use `--jrv-bg` and `--jrv-surface`; distinctive light ecommerce/print layouts remain intentional exceptions. Maintain contrast and accessibility, not exact colour on every decorative element.
11. **Published website references:** Keep the full active storefront list in `app/data/storefronts.ts` and the capture script aligned. Show a responsive, user-controlled desktop/mobile gallery and individually accessible live-homepage links on `/#websites`, plus the detailed `/experience` case study. Preserve the owner's retired-site exclusion. Website names and images illustrate self-reported contributions, not endorsements, exclusive ownership or verified uplift. Prefer owner-reviewed, locally hosted dated WebP captures; if a local capture is absent, fall back to a cached public snapshot, then a live-site link. Never fabricate a screenshot, mislabel dated visuals as current, or silently publish an incomplete capture.

13. **Privacy presentation (29 November 2026 candidate):** Render the compact first-visit notice in normal document flow at every viewport. Once accepted or rejected, show no floating privacy control. Offer a quiet, 44px accessible footer settings button; deliberate reopening stays in the footer. Keep prior storage key, pre-paint suppression, explicit opt-in and withdrawal. Hide the project dock when the footer is visible. No colour-token change.

12. **Published systems engineering flagship:** The homepage contains a separate interactive Shopify app / Cloudflare Worker / Workers KV / CartonCloud engineering case study after the eleven website previews and four existing project cards. Preserve the original `/cartoncloud-integration` page. Reuse Obsidian / Electric Teal / Ember in conceptual CSS-only diagrams, preserve reduced motion and accessible CTAs, and clearly label fictional API and customer-message demonstrations. **Production** is indexable with a distinct self canonical and sitemap entry. **Vercel previews** remain `noindex,nofollow` and omit the new route from their sitemap. Worker-based ETA writes are verified source behaviour; the five-minute notice and Shopify email-first/SMS-if-no-email fallback are merchant-reported, not proof of message sending or receipt.

14. **Homepage editorial hierarchy (4 December 2026 candidate):** Prefer descriptive section headings over numbered, tracked uppercase section labels and repeated accent-coloured headline fragments. Preserve meaningful numbers, factual experience, demonstration state and technical labels. Keep one concise hero introduction before the existing primary and secondary actions; retain the distinct client/hiring links, native skip destination and finite GSAP entrance. Ember remains the primary action and focus colour, with intentional hero emphasis; no new root tokens or changes to nested demo state styling. Keep the contact section’s “Your next move” identity.

15. **Featured project storytelling (4 December 2026 candidate):** Use compositions suited to the actual subject. The storefront lab pairs its introduction with an ordered customer journey; the theme lab uses a wide explanatory figure for three conceptual architecture roles. Preserve native list semantics, reading order, truthful demonstration boundaries, existing case-study links and 44px minimum touch height. Stack on narrow screens and avoid repeated decorative browser chrome and nested preview cards. Use canonical JRV tokens without adding assets, scripts or motion for static illustrations.

## Maintained file map

| Area | Relevant source and review point |
| --- | --- |
| Global visual tokens, base navigation and footer | `app/globals.css` |
| Cinematic homepage and shared component accents | `app/page.tsx`, `app/cinematic-home.css`, `app/components/commerce-workbench.css`, `app/components/consent-manager.css`; verify first-screen client/hiring paths and the new `#websites` gallery |
| Published custom app / systems flagship, notification journey and interactive route | `app/page.tsx`, `app/components/FeaturedSystemsLab.tsx`, `app/components/featured-systems-lab.css`, `app/projects/commerce-integration-engineering/*` (including `CustomerCommunicationLab.tsx`), `lib/commerce-integration-demo.mjs`; verify the 11-site gallery, four original cards, fictional email/SMS previews, no real customer data and all simulation safety boundaries |
| Shopify service routes | `app/components/cinematic-service.css` |
| Analytics, B2B, and CartonCloud case studies | `app/analytics-lab/*.css`, `app/b2b-modernisation/*.css`, `app/cartoncloud-integration/*.css` |
| Spend & Save and data pipeline | `app/projects/spend-and-save/page.tsx`, `app/projects/spend-and-save/*.css`, `app/data-extraction-automation/*`; inspect the project/hiring closing panel |
| CSS Lab and editorial storefront | `app/css-lab/css-lab.module.css`, `app/editorial-homepage-demo/demo.module.css` |
| Résumé gallery and exported documents | `app/resume/resume.css`, `app/resume/resume-export.ts` |
| Published storefronts, their homepage screenshot sources and gallery | `app/data/storefronts.ts`, `app/experience/StorefrontShowcase.tsx`, `app/experience/StorefrontPreview.tsx`, `app/experience/page.tsx`, `public/portfolio/storefronts/capture-provenance.json`, `scripts/capture-storefronts.mjs`, `scripts/optimise-storefront-captures.py`, `docs/STOREFRONT_CAPTURE_WORKFLOW.md`; maintain screenshot provenance, approval and fallback review | 
| Favicon and diagrams | `app/icon.svg`, `public/portfolio/eve-curls-markets.svg` |
| Automated checks | `tests/portfolio-palette.test.mjs`, `tests/portfolio-palette-browser-qa.mjs`, CI in `.github/workflows/portfolio-ci.yml` |
| Documentation | This guide, `README.md`, `CONTRIBUTING.md`, `ENGINEERING_STANDARDS.md`, `CHANGELOG.md` |

This map is not exhaustive. Always inspect the actual affected files and comments.

## Required process for every future visual update

1. **Read before editing:** This living guide, the current `CHANGELOG.md`, the affected CSS/JSX/SVG, existing inline comments, and current release status.
2. **Apply the shared palette:** Reuse existing tokens. If changing a canonical token or adding one, update `app/globals.css` and its matching table row **in the same commit**. If changing a scoped exception or usage rule, update its explanation here.
3. **Update documentation as part of the change:** Amend relevant rules and file-map entries here, add a dated entry under **Design-system history**, update affected inline code comments, and add a dated repository `CHANGELOG.md` entry describing the reason, affected files, validation, and release status. Preserve old records.
4. **Check functionality and accessibility:** Run `npm test`, `node scripts/check-public-safety.mjs`, `npx tsc --noEmit`, and `npm run build`. For UI changes, run the existing GitHub Chrome desktop/mobile browser suite, review screenshots, and check focus, hover, contrast and reduced motion.
5. **Publish only after approval:** A READY Vercel preview is not a live release. Confirm the intended branch, keep the approved original-résumé retirement intact, and obtain explicit approval before merging or changing production.

**Automatic drift protection:** `npm test` verifies each `--jrv-*` CSS token against the matching documented HEX code below and verifies that developer guidance links to this file. A colour change to `app/globals.css` without a corresponding update here fails the test. Human review remains necessary for visual quality and use of route-scoped exceptions.

## Design-system history (maintained)

4 December 2026 — Hallmark Phase 2 candidate: replace two matching nested lab previews with a four-stage ordered customer journey and a full-width three-role theme architecture figure; use flat technology text, native captions/lists, wrap-safe CTAs, forced-colours focus and shared JRV tokens. Phase 1 commit `739e2c4` passed portfolio checks (47328143131), live/candidate browser audit (47328143190) and has a READY Vercel preview. Phase 2 source and responsive assertions added; exact-head validation, screenshot review and automated Hallmark lint pending. No production release.

4 December 2026 — Hallmark-informed homepage editorial candidate: remove the decorative hero status dot and redundant section overlines, replace slogan-like headings with descriptive titles, condense the hero introduction, and use canonical Ember/foreground tokens for the touched declarations. Preserve the H1, experience fact, native anchor IDs, two audience paths, four-project studio, eleven-site gallery, all lab links, contact composer, brand assets and consent. Manual source review only; actual Hallmark lint, exact-head CI, desktop/mobile screenshots and owner approval are pending. No production release.

3 December 2026 — Performance candidate: static brand-gradient preview placeholders replace repeating background-position shimmer; retain frame dimensions, local lazy images, fade and error fallback. The contact dock registers listeners only on eligible routes and coalesces geometry reads into a pending frame, preserving its threshold and privacy-footer exclusion. No field performance improvement claimed; exact-head validation pending.

3 December 2026 — Inner-page consistency candidate: shared Flow/Experience headers use fluid title and back-link spacing, canonical teal navigation and Ember focus; shared demo back links and service headers use 44px minimum targets. Experience actions wrap without changing destinations. Preserve bespoke project diagram layouts and light résumé exceptions. Exact-head QA pending.

3 December 2026 — Responsive component candidate: retain native mobile disclosure with a 44px trigger and links, viewport-bounded scrollable menu with dynamic viewport fallback, shrinkable case and contact grids, wrap-safe contact actions and narrow-screen email. Add 320px homepage browser coverage. Gallery focus regression contract follows the remaining controls after decorative progress conversion; no root token changes.

3 December 2026 — Gallery navigation candidate: retain eleven named native selection buttons and manual previous/next controls; progress is non-interactive and hidden from assistive technology to eliminate duplicate tab stops. Gallery-root shortcuts do not intercept descendant keys. All selection/navigation controls have 44px minimum height, index focus has extra clearance, and finite arrival motion uses transform/opacity without animated blur. Preserve the local captures, fallback links and reduced motion.

3 December 2026 — Homepage visual refinement candidate: consolidate the hero heading cascade into an effective desktop scale and intentional tablet/mobile scales, tighten mobile hero whitespace, improve audience-card and supporting copy readability, and make section spacing fluid. Preserve headline, CTA destinations, desktop three-line target, interactive studio, canonical colours and consent. Visual approval and exact-head QA pending.

3 December 2026 — Shared CSS candidate: canonical Ember focus on selected shared dark surfaces (standards, hiring, service links, case context, gallery controls and contact dock), with system Highlight in forced colours. Shared container gutters use logical inline padding at existing sizes. Preserve light preview and archive exceptions, root tokens and route clipping pending individual overflow review.

3 December 2026 — Decorative motion candidate: keep the hero status accent and interactive console static, retaining their colours, shadow and responsive perspective. Preserve finite GSAP entrance motion, existing reduced-motion handling and user-triggered demonstrations. Avoid indefinite decorative movement and repeated shadow painting. Exact-head browser validation pending.

3 December 2026 — Service focus candidate: the four shared service routes use the canonical Ember focus outline for links and FAQ summaries, with native system Highlight in forced-colours mode. Existing light-paper exceptions and global case-study focus rules are unchanged. Browser tests cover ordinary and emulated forced-colours focus; exact-head validation pending.

3 December 2026 — Homepage landmark candidate: separate header/footer from native main, focus the first meaningful hero label using a native fragment and negative tabindex, retain visible Ember focus and system Highlight in forced colours. Scope overflow relief to the homepage main only. Browser verification pending.

3 December 2026 — Foundation candidate: remove duplicated homepage canonical tokens, isolate the existing homepage border shade and unify homepage focus colours. `app/cinematic-home.css`, `tests/portfolio-palette.test.mjs`. Source review performed; exact-head CI and browser comparison pending. No production release.

| Date | Version | Decision and affected areas | PR / verification / release |
| --- | --- | --- | --- |
| 22 November 2026 | 1.0 | Establish Obsidian / Electric Teal / Ember; document ten canonical CSS tokens, allowed light contexts, favicon and contribution policy. | Draft PR #96, initial palette commit `c6950c48`, responsive CI `ff7e05de`. Not published. |
| 22 November 2026 | 1.1 | Establish a shared conversion-story ending: scope and evidence boundaries, direct project enquiry, and a separate hiring path. First use on Spend & Save, without new brand tokens or visitor tracking. | Draft PR #96; exact-commit source and responsive browser checks required. Not published. |
| 22 November 2026 | 1.2 | Replace generic hero proof badges with first-screen goal-led client and hiring links; sharpen Shopify, B2B, Python and Cloudflare capability copy. No new site-wide colour tokens. | Draft PR #96; GitHub desktop/mobile CI `44993640538` succeeded. Not published. |
| 22 November 2026 | 1.3 | Reinstate the 11-site public-homepage gallery after the technical projects, update legacy experience/card colours to Obsidian/Teal/Ember, keep the dated screenshot source and fallbacks explicit. No new root palette tokens. | Draft PR #96; exact-commit source, visual and responsive QA required. Not published. |
| 22 November 2026 | 1.4 | Prefer optimised, locally hosted dated homepage screenshots over unreliable remote thumbnail generation; preserve two-level fallbacks and exclude the incomplete Axlrodd desktop image. | Draft PR #96; 21 WebP assets imported at `4a0d040b`, importer removed, full responsive CI and owner publication-rights review required. Not live. |

| 22 November 2026 | 1.5 | Correct the public homepage gallery's provenance copy and source comments so 21 first-party-hosted dated WebPs are not mischaracterised as third-party-only captures. Inspect exact-head CI desktop/mobile galleries and flagship case-study palette screenshots. No palette tokens, layout, assets or runtime image logic changed. | Draft PR #96; visual source run `44995892908` at `d5b9b936`; post-copy CI and preview required. Not published at that point. |
| 22 November 2026 | 1.6 | Record completed production publication, exact-head CI, website preview gallery, 11 site links, four project colour families and remaining external review limitations. No changes to brand tokens or runtime code. | PR #96 merged as `2c95f43c`; final source CI `44997913434` passed; Vercel deployment `dpl_2MmaXk9YgwnKr5dVAxQS8e5henky` READY and aliases assigned. |

| 22 November 2026 | 1.7 | Draft a separate custom Shopify app engineering flagship after the published 11-site gallery, retaining the original four selected-work cards and existing CartonCloud case study. Reuse the established Obsidian/Teal/Ember palette and add educational browser-only systems diagrams. No new global CSS tokens or changes to the published favicon. | New draft integration branch `integration/commerce-systems-latest-main-20261122`; source CI `45026760172` passed at `afee9c51`, including wide/mobile visual screenshots and colour QA. **Not published**. |

| 22 November 2026 | 1.8 | Clarify the draft systems page's environment-aware publication rule: Vercel previews remain noindex and omit its sitemap URL; a separately approved production merge enables a self-canonical indexable page without retiring the original integration case study. No palette or component styling changed. | Draft PR #100 SEO staging; GitHub Actions `45028014444` and `45028021908` passed at `8634961`; preview HTTP confirmed noindex and sitemap exclusion. No production release. |

| 22 November 2026 | 1.9 | Add a dedicated Worker ETA → typed Shopify order metafields → reported five-minute customer email/SMS → later fulfilment/tracking presentation to the draft engineering case study. The actual five-minute schedule and SMS provider are not verified in Worker source, and sample messages use fictional values only. Retain the canonical JRV Obsidian/Teal/Ember palette with a pale email preview and mobile-stacked layout; no new global tokens or favicon changes. | Draft PR #100; `aecd1ff` passed complete GitHub Actions run `45029976900`, including 1440/768/390 responsive interaction checks and desktop/mobile screenshot review. No production release. |

| 23 November 2026 | 1.10 | Correct the customer notification illustration: the merchant reports Shopify uses email when present, otherwise SMS if a mobile number is available and no email exists. Remove the independent SMS toggle and show recipient-channel fallback as an automatic routing decision in the ETA and fulfilment previews. Maintain JRV colour tokens, responsive layout, and clear evidence boundaries; do not involve Klaviyo or send messages. | Draft PR #100; unit/browser QA and Vercel review pending. Published v1.6 remains unchanged. |

| 23 November 2026 | 1.11 | Publish PR #100 to production, preserving the established 11-site gallery, four earlier projects, original CartonCloud case study and the Obsidian/Teal/Ember palette. Maintain environment-aware indexing, source-safe ETA order metafields and the merchant-reported Shopify email-first/SMS-fallback explanation. No visual tokens, assets or customer notification infrastructure changed in the release-record follow-up. | Explicit owner approval; merge `d8d2df7`, production Vercel `dpl_31QnTs1A9tFqJ1gxdtiGLyqTUT45` READY; homepage, engineering route, original CartonCloud route, canonical and sitemap verified; source/browser QA `45075036701` SUCCESS, post-merge validation `45081426570` SUCCESS. |

| 23 November 2026 | 1.12 | Integrate same-origin WebP-only storefront previews with direct accessible live-site fallbacks; upgrade the shipping-integration case study to an Obsidian/Teal/Ember responsive diagram-led layout; publish a first-party social sharing image; and run every browser regression suite for every pull request. The JRV palette and favicon remain unchanged. | PR #101 merged as `7ec0548`; exact-head GitHub Actions `45084247730` passed at `4aa0db4`, Vercel preview `dpl_DxcvuqATfcHJC89YyzFiuj9GV62R` READY, production `dpl_6FQT6JQ68gHQYg1BxrhNNMByaBs4` READY with both domains assigned. Historical PR #99 remains unmerged. |

| 23 November 2026 | 1.13 | Published: separate project enquiries from recruitment on all four shared service routes, with accessible responsive two-choice contact cards. The Experience page leads hiring visitors to the existing homepage composer using a fixed non-identifying `?intent=hiring` marker. Correct the dated first-party screenshot provenance and preserve the ten Obsidian/Teal/Ember tokens, `{JRV}` favicon, 11-site gallery, existing systems case studies and consent-gated analytics. | Owner-approved PR #102 merged as `ba78cd8` after exact-head `b8fdc07` passed full GitHub Actions 45096347418, responsive screenshot review, and Vercel preview `dpl_2T9NHfJC7CW4Bff2W5jgDog6kJt5` READY. Vercel production `dpl_8biWWYLeNYHi4n7txq9KmuVdF47X` READY with both domains assigned; no real emails, tracked enquiries, or privacy-setting changes. |

| 23 November 2026 | 1.14 | Published: first-visit privacy notice in normal flow above mobile/tablet content (up to 800px); hide redundant fixed settings pill while the notice is open, restore it after close/choice; clear the case-study dock and mobile contact note. Label the consent panel, allow Escape to dismiss without accepting, and restore keyboard focus after deliberate interaction. Preserve ten JRV tokens, wordmark/favicon, 11-site gallery, existing contact paths, and consent-defaults. | Owner-approved PR #103 merged as `ae92409` from exact-head `78b15a1`; source/browser GitHub Actions `45100658874` SUCCESS with screenshots reviewed and Vercel preview `dpl_FVu6qw5M86JCfTPshev6roeKcDTR` READY. Production `dpl_6HpFimqrgbTKW8tJi6oavZ1cnGWf` READY on both custom domains; post-merge GitHub source checks `45103204365` passed (full browser suite tested on the exact PR head). No Shopify/Worker/analytics configuration changes. |

| 26 November 2026 | 1.15 | Publish stable GSAP 3 and the official React hook for a non-essential homepage hero entrance and four explanatory project diagrams: shipping responsibility flow, Shopify App Engineering event path, CartonCloud failure-aware trace, and Spend & Save stage inspector. Keep all ten JRV colours, SSR content/H1, privacy choices, native scrolling, contact links, 11-site gallery and existing demos intact. Shipping alone uses scoped on-view ScrollTrigger and Replay; the engineering and CartonCloud labs offer opt-in Play/Pause with failure stops, while Spend & Save animates manual selection. Reduced-motion and static alternatives remain usable. | Owner-approved PR #106 merged as `7ec6d0c` from exact source `1c91d93`; GitHub Actions `45782301947` SUCCESS (source/build/SEO plus full browser suite), Vercel preview `dpl_4VysrqHHS8Bi4G4h45Gi9WVTQguF` READY, and production `dpl_3vENrX4TXaUPDbVqMj9K3sXWGsnk` READY on both domains. No live API writes, third-party tracking changes or real order/notification actions. |

| 29 November 2026 | 1.16 candidate | Non-floating first-visit notice and quiet in-flow footer privacy choices at all sizes; retire privacy-specific fixed-overlay spacing, preserve saved consent and JRV tokens. | Source review and regression updates; exact-head CI, preview and approval pending. |

**Next design-system change:** add a new row with the actual date, version, affected tokens/routes, reason and PR/commit. Update the current table, source comments and `CHANGELOG.md` as needed. Never overwrite the historical row.

## References

- [Dated palette implementation and QA record](jrv-brand-palette-2026-11-22.md), retained as historical evidence rather than the maintained guide.
- [Engineering standards](../ENGINEERING_STANDARDS.md), [contribution guidance](../CONTRIBUTING.md), and [release coordination](portfolio-release-candidate-2026-11-22.md).

## 24 November 2026: storefront engineering case study (draft)

The new `/projects/storefront-engineering` case study reuses the established JRV palette and existing site-wide layout; it introduces no new colour tokens, font or favicon changes. The route uses local state to demonstrate a fictional homepage, accessible menu control, product portion selector and a deliberately non-authoritative delivery input. Its styles are isolated in `app/projects/storefront-engineering/storefront-engineering.css`. Review at 320px, 390px, 768px and 1366px before publication. Source and ownership boundaries are documented in `docs/STOREFRONT_ENGINEERING_CASE_STUDY.md`. Status: draft, not published.

## 27 November 2026 — lifecycle studio candidate (no palette change)

The new scoped studio uses the existing JRV v1.15 tokens, responsive graph/inspector layout, visible focus and manual controls. Motion is optional. See [Lifecycle studio](LOGISTICS_LIFECYCLE_STUDIO.md). This is an unmerged candidate, not a published design-system release.

Phase 2 candidate adds a sticky desktop graph with native scrolling, a responsive chapter list, explicit manual controls and shared system topology. No token changes; exact-head verification pending.

Phase 3 candidate adds a responsive Worker function selector, editable JSON and execution output, visible focus and Ember Run control using existing tokens. No colour changes. Dedicated browser tests pending.

Phase 4 candidate adds searchable 29-key order data explorer, six lifecycle choices, previous/attempted/stored comparisons and a responsive inspector using the existing JRV tokens. No palette changes; exact-head browser verification pending.

Phase 5 candidate adds an optional-motion trust-boundary graph, labelled security controls and execution inspector using existing JRV tokens. Text distinguishes acceptance from rejection; no palette changes. Dedicated browser verification pending.

Phase 6 candidate adds a responsive API workbench with labelled controls, request/response panels, trace cards and existing Ember execution control. Existing colour tokens are unchanged; dedicated desktop and mobile QA pending.

Phase 7 candidate adds a responsive schematic freight scene, dynamic carton icons, journey controls, metrics and digital event inspector. Teal marks data and Ember physical motion; existing tokens remain unchanged. Browser verification pending.

Phase 8 candidate adds a responsive fixed-template inspector and customer email/SMS text preview with existing JRV tokens, explicit readiness labels and reduced-motion support. No palette changes. Exact-head browser verification pending.

Phase 9 candidate adds an incident inbox, metrics, checkpoint inspector, audit trail and explicit recovery controls using existing JRV tokens. State is communicated with text, not colour alone. No palette changes; exact-head browser QA pending.

Phase 10 candidate: all-viewport chapter index, compact wrapping header and direct hero CTAs. Existing tokens and earlier lab sections retained; 320/390/768/1366px keyboard/navigation checks added. No palette changes. Exact-head verification pending.

27 November 2026 follow-up candidate: prior 3d66e3a passed full CI 45951631001. All six sampled mobile routes reported 0.3028 local layout shift. The first-paint candidate preserves the approved in-flow privacy layout, renders the initial notice server-side, and hides it before hydration only for a stored decision. Existing storage key, analytics opt-in, focus behaviour, tokens and contact accessibility are retained. Pre-hydration and normal first/returning-visitor regression tests added; revalidation pending.

## 29 November 2026 — Theme Engineering palette alignment candidate

`app/theme-engineering/theme-engineering.css` inherits the existing ten global tokens for portfolio chrome, technical states, actions and focus. Light fictional storefront previews use approved cool paper and dark teal; product illustrations remain independent artwork. No canonical token changes. Exact-head CI and visual approval pending.

### 29 November 2026 — Reference explorer candidate
Uses existing te-lab and te-tabs styles, canonical tokens, bounded source panel and 44px file controls. No palette changes. Exact-head browser validation pending.

Reference trace candidate: numbered source lines, teal active highlights, manual stage controls and optional scoped GSAP replay. Existing tokens retained; browser QA pending.

### 29 November 2026 — Service deliverables, released and browser-validated
Optional merchant challenges and deliverables reuse existing responsive service cards. Native FAQ disclosures use canonical JRV surface, border, foreground, muted, teal and focus tokens with 44px minimum summary height. No animation, new tracking or palette changes. Live production QA for four routes at 1440 px, 390 px, and 320 px confirmed Enter/Space activation, visible focus outline, page fit, and FAQ hit areas (minimum observed 56 px); this is not an exhaustive assistive-technology or visual regression audit. See `docs/releases/pr-114-production-qa-2026-11-29.md`.

### 3 December 2026 — Production axe remediation candidate

Production browser audit run 47078623888 identified serious label-in-name, contrast, prohibited ARIA and keyboard scroll-region findings. Candidate changes preserve canonical root tokens, use the muted token for dark code line numbers, and darken small labels inside the intentional light B2B and notification previews. Visible names lead or appear in accessible names; decorative sequence numbers and launch symbols are excluded from the accessible name. Independently scrollable tables, payloads and code examples receive named regions and visible keyboard focus. Exact candidate browser/axe validation and publication remain pending. No change to consent, analytics or brand assets.

**3 December 2026 candidate validation correction:** axe candidate run 47080096554 verified the B2B, analytics and engineering-route changes, but the homepage gallery and site index still failed label-in-name. The displayed sequence numbers must be included in the accessible names, not merely marked aria-hidden. Keep the visible number and name contiguous for voice control. The decorative arrow icons remain hidden. No palette changes.

**3 December 2026 native naming correction:** Run 47080955170 still detected the label-in-name rule on numbered homepage controls. Use native button and link names derived directly from their rendered text instead of rebuilding the name with `aria-label`. The group provides context and external links carry a separate new-tab description. No visual change. Candidate retest required.

### 3 December 2026 — Accessibility remediation published and verified

Native text names for gallery controls and links, named keyboard-scroll regions, contrast corrections and existing JRV tokens are now published via PR #124 (`e0c7c3e`). Exact candidate CI and post-deployment browser audit 47084255596 passed. All 54 rendered samples across three engines and three widths reported zero axe violations; Lighthouse run 47084255310 met the 100 accessibility median target on all six routes on both device profiles. No root palette, brand assets or consent policy changes. See `docs/PRODUCTION_AUDIT.md` for evidence and limitations. This does not certify full WCAG conformance.
