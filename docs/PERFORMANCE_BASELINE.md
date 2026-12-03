# Portfolio performance baseline — 3 December 2026

Status: partial baseline, read-only production investigation. Fresh live measurements are pending.

## Release and recovery

- Production: www.jrvallite.com and jrvallite.com; Vercel deployment dpl_BSbenWULeP4pZriqHsYGUXtaCDEe, READY, main 7ad47dc7e5442763f30361fb2bad6b2fae68d12e, merged PR #117.
- [Vercel deployment](https://vercel.com/my-dojo/developer-portfolio/BSbenWULeP4pZriqHsYGUXtaCDEe).
- Prior READY rollback candidate: dpl_6JWc9pV7TNiyhA6Zjz76Nwf9ygnf, commit 1c874fdbbe1109dc3e3419ce9fba90543915f252. This is a recovery reference only; rolling back would remove the latest privacy update.
- [Post-merge CI 46267894538](https://github.com/bonvallite/developer-portfolio/actions/runs/46267894538): validate succeeded (safety, unit/Python tests, TypeScript, build, rendered SEO); browser job skipped by workflow policy.
- [PR #117 CI 46267350836](https://github.com/bonvallite/developer-portfolio/actions/runs/46267350836), candidate 6d0de552dec40bd7690523258954f97fdc8b58f6: validate and browser QA succeeded. Browser artifact 15312464665 available when inspected, seven-day retention. Candidate evidence is historical local-run evidence, not a new production browser test.
- Vercel grouped error/fatal runtime log query for the exact deployment over the latest 50 minutes returned no groups. This does not establish zero client-side errors or complete historical coverage.

## Build-reported JavaScript

Source: production build events for the deployment above. 37/37 generated static pages; Next.js build reported 44 seconds. Build-reported First Load JS is not a complete live network transfer or main-thread timing measurement.

| Route | Route size | First Load JS |
| --- | ---: | ---: |
| / | 9.54 kB | 144 kB |
| /projects/commerce-integration-engineering | 91 kB | 243 kB |
| /theme-engineering | 11.1 kB | 160 kB |
| /shipping-integration | 1.58 kB | 153 kB |
| /projects/spend-and-save | 10.1 kB | 145 kB |
| /cartoncloud-integration | 6.13 kB | 141 kB |
| /b2b-modernisation | 12 kB | 118 kB |
| /analytics-lab | 8.9 kB | 115 kB |
| /experience | 2.41 kB | 114 kB |
| /shopify-developer | 193 B | 106 kB |
| Shared across all routes | — | 103 kB |

The integration studio's reported first-load JS is about 69% larger than the homepage's. Investigate its module graph and interaction-driven loading, without removing useful demonstrations or prematurely setting an arbitrary bundle-size cap.

## Retrieved local synthetic baseline

Source: [PR browser job 141360539923](https://github.com/bonvallite/developer-portfolio/actions/runs/46267350836/job/141360539923), 29 November 2026, performance-lab step. Script: [tests/performance-lab-browser-qa.mjs](../tests/performance-lab-browser-qa.mjs). One fresh browser context and one unthrottled loopback sample per route/viewport, headless Chrome, reduced motion, no analytics consent. Observation ends approximately 1.1 seconds after load. Times in ms; bytes are same-origin encoded resource body sizes, not total network transfers including HTML or headers. FCP equalled observed LCP in these 12 samples. The shift sum is provisional, not a full session-window CLS calculation. INP not measured.

| Route | Viewport | TTFB | DCL | Load | FCP | Observed LCP | Observed shift sum | Resource bytes |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | Desktop | 5.4 | 64.3 | 188 | 196 | 196 | 0 | 257353 |
| / | Mobile | 5.3 | 62.9 | 173.2 | 172 | 172 | 0 | 177552 |
| /cartoncloud-integration | Desktop | 3.8 | 49.1 | 143.5 | 128 | 128 | 0 | 220474 |
| /cartoncloud-integration | Mobile | 3.9 | 74.3 | 155.1 | 152 | 152 | 0 | 220474 |
| /analytics-lab | Desktop | 3.5 | 60.3 | 153.1 | 168 | 168 | 0 | 205684 |
| /analytics-lab | Mobile | 5.7 | 44.3 | 148.6 | 140 | 140 | 0 | 205684 |
| /b2b-modernisation | Desktop | 3.1 | 114 | 164.3 | 144 | 144 | 0 | 211795 |
| /b2b-modernisation | Mobile | 5.1 | 50.2 | 150.5 | 140 | 140 | 0 | 211795 |
| /projects/spend-and-save | Desktop | 2.2 | 50.1 | 136.2 | 128 | 128 | 0 | 206540 |
| /projects/spend-and-save | Mobile | 4.7 | 59.6 | 142.5 | 120 | 120 | 0 | 206540 |
| /projects/commerce-integration-engineering | Desktop | 6.1 | 208.6 | 289.6 | 196 | 196 | 0 | 331707 |
| /projects/commerce-integration-engineering | Mobile | 4.2 | 171.8 | 254.3 | 212 | 212 | 0 | 331707 |

Desktop 1366×768; mobile 390×844. All 12 sampled navigations returned HTTP 200, contained an H1 and passed assertions for no horizontal overflow, zero pageerror events and zero requests to the script's optional analytics URL patterns. These are limited local-run assertions; not proof of comprehensive accessibility, privacy, or production performance.

## Pending production metrics

| Metric | Proposed target | Actual production |
| --- | --- | --- |
| Lighthouse performance | >=90 | Not measured |
| Lighthouse accessibility | >=95 | Not measured |
| Lighthouse best practices | >=95 | Not measured |
| Lighthouse SEO | >=95 | Not measured |
| Field LCP p75 | <=2500 ms | Unavailable |
| Field INP p75 | <=200 ms | Unavailable |
| Field CLS p75 | <=0.1 | Unavailable |
| Client-side unhandled errors | 0 on tested journeys | Not measured |

On 3 December, direct curl to the live origin failed DNS resolution; web retrieval of the origin and PageSpeed API was unavailable. Vercel exposes Speed Insights metric names, but the project LCP-count observability request returned HTTP 400. It is not evidence of no traffic or no data. No monitoring was activated or modified. Use the existing Vercel Speed Insights dashboard if data is available; check sample counts, device and production filters before reporting p75. See [Speed Insights metrics](https://vercel.com/docs/speed-insights/metrics).

## Repeatable measurement protocol

1. Verify exact deployed commit and URL; record UTC timestamp, Chrome/Lighthouse versions, hardware, CPU/network throttling, location, viewport and consent state.
2. Run three independent cold-cache Lighthouse navigation samples per target route on mobile and desktop with identical settings. Report median plus range and preserve JSON reports. Measure homepage, commerce integration studio, theme engineering, shipping integration, spend-and-save and experience first.
3. Capture navigation requests and transfer sizes by resource type, JS long tasks and interaction traces, CSS coverage before and after representative interactions, LCP element and image loading priority. Do not infer production timings from builds. Test both rejected/unset and accepted analytics using an isolated QA environment where consent is required and appropriate; never submit actual enquiries.
4. For interactive lab responsiveness, exercise workbench controls, gallery navigation, diagram steps, keyboard paths and consent settings. Inspect input delay, processing and presentation delay. Lighthouse navigation is not an INP measurement. Where existing authorised field data is available, report p75 and sample counts separately for mobile and desktop.
5. Repeat at 320, 390, 768 and 1366 px, 200% text zoom, reduced and normal motion, keyboard-only, plus Safari/WebKit and Firefox. Preserve static fallbacks and approved brand tokens.
6. Compare the same routes and conditions before/after; investigate regressions rather than declaring success from a single run. No release until exact-head CI, preview and separate owner approval.

See [modernisation register](MODERN_WEB_GUIDANCE_AUDIT.md).
