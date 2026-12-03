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
