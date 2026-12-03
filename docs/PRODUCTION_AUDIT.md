# Live production audit

Target: https://www.jrvallite.com (public production only). This workflow is independent of Vercel deployment and does not build or publish the application.

## Lighthouse baseline

The production-audit workflow runs on pull requests affecting its configuration, the named audit development branch, manual dispatch, and a weekly schedule once merged into the default branch. The initial run uses Ubuntu 24.04, Node 22, runner Chrome and Lighthouse CI 0.16.1. Desktop and mobile run independently, three navigations per route across six public routes. Reports and assertion output are retained for 14 days in GitHub Actions; no temporary public Lighthouse storage or deployment credentials are used. Reports are accessible according to repository permissions.

Targets (median of each route/device): performance 95, accessibility/best practices/SEO 100, LCP <= 2500 ms, CLS <= 0.1, TBT <= 200 ms. Targets are warnings during baseline collection, not release gates. Collection failures fail the job. No contact form submissions or consent opt-in are intended. Ordinary page requests may still appear in server logs.

These are synthetic measurements, not field Core Web Vitals or proof of WCAG conformance. TBT is not INP. Runner hardware, network, Chrome version and current deployment affect results. Compare like-for-like runs. Live interaction and axe-core checks run in a separate workflow; field INP remains separate work.

## Running and reviewing

Open Actions > Live production audit, select a run, inspect both Lighthouse matrix jobs and the separate Live production browser audit and download the device-specific artefacts. Review individual JSON/HTML reports and assertion warnings, prioritising reproducible issues. Manual dispatch and scheduled runs become available after the workflow exists on main. During development the explicit audit branch push trigger provides initial execution. Do not merge or change production without owner approval.

Upstream configuration: https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md

## Rendered browser, consent and HTTP audit

The separate browser workflow installs Playwright 1.56.1 and axe-core 4.14.1 into an isolated runner directory. It uses runner Chrome in reduced-motion mode, 1366px, 390px and 320px viewports across the same six routes. Each route checks visible H1, overflow, canonical, page exceptions and attempted optional tracking. Axe WCAG A/AA tag scans report all violations and incomplete rules; critical violations fail the job. Desktop/mobile homepage checks exercise gallery keyboard navigation, skip link, rejection persistence, stubbed acceptance and withdrawal. Ten HTTP endpoints verify indexing protection absence, selected security headers and sitemap/robots availability. The JSON report retains failures and selector-level accessibility findings. No contact forms, downloads, external navigation, provider requests or analytics events are delivered; acceptance is simulated with intercepted providers. First-party read requests are genuine. These Chromium checks do not certify other engines, real devices or manual assistive technology. Reduced-motion checks do not measure smoothness of full-motion GSAP. See https://github.com/dequelabs/axe-core/blob/develop/doc/API.md and https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/accessibility/accessibility.md.

## Baseline evidence and cross-browser expansion (3 December 2026)

PR #123 was merged as `839bf53a78387546eba91ca24f2743a36a1a2d43` under owner authorisation. The completed Lighthouse baseline (run 47078623921) used 36 samples and all median performance, best practices and SEO scores were 100. Accessibility medians were 96 on B2B and 93 on commerce engineering; other routes scored 100, which does not imply every axe rule passed. Browser run 47078623888 recorded 20 repeated serious rule findings across 18 samples, with zero critical findings, tracking attempts, overflow or exceptions. Existing regression run 47078623985 passed.

PR #124 extends the live workflow to runner Chrome plus Playwright-pinned Firefox and WebKit. All three engines run six routes across three widths, two interaction sequences and ten HTTP checks per engine. Browser installation and matrix failures remain visible, and artefact names include engine. Candidate accessibility is an independent loopback build on PRs: it checks the same rendered states and consent interactions, requires zero serious/critical axe findings, expects public canonical URLs, and omits production-only HTTP headers. This prevents confusing live baseline results with unpublished fixes. Only the fixed public target and loopback candidate are supported. Never submit visitor data or send analytics. WebKit emulation is not proof of physical iOS Safari behaviour. See https://github.com/microsoft/playwright/blob/v1.56.1/docs/src/browsers.md.

### Candidate results and correction

Run 47080096554: Chromium, Firefox and WebKit each passed 18 live rendered samples, two interaction sequences and ten HTTP checks (54/6/30 total), with zero runtime exceptions, overflow, tracking attempts or critical axe findings. Existing serious findings remain on the live baseline. The loopback candidate passed all five non-homepage routes at all three widths; the remaining homepage label-in-name failures affected 17/13/13 elements at 1366/390/320px. Artefact 15706227454 identified gallery index controls and numbered external links. Include their visible numeric labels in accessible names and accept both old and new names in the production interaction test while the old release remains live. Re-run the unchanged strict candidate gate before publication.

Run 47080955170 repeated the homepage finding (17/13/13 nodes). Candidate report artefact 15705104256 was extracted and inspected; it identifies six gallery buttons and eleven website links at desktop. Native names replace custom aria-label overrides. The Chromium live interaction job also failed one immediate keyboard-state assertion; establish hydration by selecting a real gallery choice, then await the selected state instead of assuming synchronous React updates. Preserve the keyboard interaction and strict axe assertions. New exact-head validation pending.

## Production release closure — 3 December 2026

PR #124 merged as `e0c7c3e65b99f54979c5ba223fe68720471753ae`; Vercel `dpl_48v6GxztScb1JSuZ9gDxmCSm8tqB` READY, www and apex aliases verified. Exact candidate `246fffaccb86345ab0de7f823b1c35ed3c00c873` passed runs 47082034611 and 47082034671; main validation 47083299001 passed. Recovery reference: `dpl_2TKXJ5MF8Ekzdfhwbh72XDUdhayA` (rollback availability not tested).

Post-deployment [Lighthouse run 47084255310](https://github.com/bonvallite/developer-portfolio/actions/runs/47084255310): both device jobs succeeded, 18 samples each, no assertion warnings. All six route/device medians met performance >=95, accessibility/best practices/SEO 100, LCP <=2500 ms, CLS <=0.1 and TBT <=200 ms. Reports retained as artefacts 15707694355 (desktop) and 15707458401 (mobile). Exact numeric medians beyond these assertion thresholds not independently extracted for this closure.

[Browser run 47084255596](https://github.com/bonvallite/developer-portfolio/actions/runs/47084255596): Chromium, Firefox and WebKit each passed 18 rendered samples, two interaction sequences and ten HTTP checks. Across 54 samples at 320/390/1366px, zero axe violations, runtime exceptions, overflow or optional tracking attempts; six interaction sequences and 30 HTTP checks passed. Candidate-only job correctly skipped on this push. Browser artefacts 15707103192, 15707813645, 15708391074.

Immediate production HTTP checks returned 200 on all ten endpoints, with valid canonicals, robots/sitemap and existing security headers; no production noindex header. Vercel deployment-specific 30-minute error/fatal query returned no matching groups; no drains configured. Both audits ran after alias assignment using the existing audit branch fast-forwarded to the release commit. Reports are synthetic, retained 14 days, not field INP, physical-device Safari or exhaustive WCAG conformance; no additional performance changes justified. Weekly schedules and manual dispatch remain configured.
