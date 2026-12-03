# Modern Web Guidance audit and findings register — 3 December 2026

Target: public JRV developer portfolio, production commit 7ad47dc7e5442763f30361fb2bad6b2fae68d12e. Scope: read-only source review, Vercel build/deployment evidence and existing GitHub CI. This is a manual audit, not the official npm legacy scanner. No production or Shopify modifications.

## Reference guidance

Consulted current [GoogleChrome Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) at upstream snapshot 9eb7c2884b645e85d6da1731fcaa96f5146f01a6:
- [Motion](https://github.com/GoogleChrome/modern-web-guidance/blob/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance/guides/ui-behaviors/motion.md)
- [Defer rendering heavy content](https://github.com/GoogleChrome/modern-web-guidance/blob/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance/guides/performance/defer-rendering-heavy-content.md)
- [Responsive design](https://github.com/GoogleChrome/modern-web-guidance/blob/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance/guides/css/responsive-design.md)
- [Optimise image priority](https://github.com/GoogleChrome/modern-web-guidance/blob/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance/guides/performance/optimize-image-priority.md)
- [Defer work until scroll ends](https://github.com/GoogleChrome/modern-web-guidance/blob/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance/guides/performance/defer-work-until-scroll-ends.md)
- [Identify INP causes](https://github.com/GoogleChrome/modern-web-guidance/blob/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance/guides/performance/identify-inp-causes.md)

## Prioritised findings

| ID | Evidence | Priority / confidence | Proposed change and validation |
| --- | --- | --- | --- |
| MWG-001 | cinematic-home.css includes infinite hero pulse and floating animation declarations; GsapHeroMotion.tsx gates scoped motion | High / declarations verified, computed application pending | Inspect effective styles (workbench overrides console float); bound persistent decorative motion or provide pause mechanism where necessary. Preserve colour feedback and GSAP. Test reduced and normal motion and focus. |
| MWG-002 | Homepage has extensive below-fold content; no content-visibility in three inspected home/global stylesheets | Medium / optimisation hypothesis | Profile layout and paint first; selectively trial containment on confirmed off-screen sections with calibrated intrinsic size. Test focus, anchors, find-in-page and CLS. |
| MWG-003 | QuickContactDock.tsx installs scroll/resize/resize-observer work before returning null for excluded routes | High / source-confirmed unnecessary listeners, runtime impact unknown | Skip effect on excluded paths; evaluate IntersectionObserver for footer visibility, retaining necessary prompt responsiveness. Test route changes, footer expansion, scroll threshold and cleanup. |
| MWG-004 | globals.css ~62.4 kB, cinematic-home.css ~37.7 kB, commerce-workbench.css ~14.3 kB; source sizes only | Medium / maintainability concern | Measure CSS transfer and coverage, consolidate tokens and route-specific ownership incrementally. Preserve visual output and cascade. |
| MWG-005 | Reusable layouts use viewport media queries | Medium / opportunity, not defect | Trial container-aware layouts only where necessary; keep valid viewport layouts, test nested widths, zoom and compatibility. |
| MWG-006 | StorefrontShowcase.tsx has manual gallery, live status and arrow/Home/End handler; globals.css progress indicators have small CSS padding | High / keyboard event scope and target-size verification pending | Inspect actual hit areas, focus order, shortcut handling and announcements. Avoid duplicate controls if redundant; preserve all 11 accessible site links and image fallbacks. |
| MWG-007 | next.config.ts has several security headers but explicitly defers CSP | High / source omission verified, live headers unknown | Audit consented third-party scripts and hydration, design report-only policy then evaluate enforcement. Do not enable tracking or loosen consent. |
| MWG-008 | Production build reports 243 kB First Load JS on commerce integration engineering route, versus 144 kB home | High / build evidence | Analyse import graph and deferred/non-critical lab modules; maintain all simulations and discoverability. Test first-load and first-use latency. |
| MWG-009 | Gallery uses same-origin lazy WebPs and aspect-ratio frames | Medium / existing positive pattern | Measure LCP element before changing priorities. Preserve lazy loading of off-screen images; verify dimensions and decoding. |
| MWG-010 | Live measurements unavailable; existing lab takes one unthrottled sample with reduced motion | High / evidence gap | Capture repeatable production Lighthouse and real-user p75 where available. Improve lab protocol and retain historical evidence. No new telemetry without consent/design review. |

## Phase sequencing

Phase 01: partial baseline recorded in [PERFORMANCE_BASELINE.md](PERFORMANCE_BASELINE.md); fresh production and cross-browser measurements remain pending. Phase 02: accessibility and motion; Phase 03: runtime/module loading; Phase 04: CSS; Phase 05: responsive components; Phase 06: CSP; Phase 07: browser regression; Phase 08: engineering documentation; Phase 09: separately approved release. Start by securing comparable measurements; prioritise independently verifiable accessibility defects and unnecessary work rather than speculative broad refactors.

Keep JRV design system, static content, GSAP storytelling, consent preferences, contact routes, independent fictional case studies and existing release policy intact. The adapted ChatGPT skill is accessible in this conversation; no claim is made that the upstream CLI or its scanner has been installed.

## Phase 01 record

Date: 3 December 2026. Affected documentation: this register, PERFORMANCE_BASELINE.md and CHANGELOG.md. Source inspection and historical CI/build evidence recorded; exact-head draft-PR checks and fresh production metrics not yet performed. Documentation only; no source comments need changing because runtime behaviour is unchanged. No release approved.
