# Live production audit

Target: https://www.jrvallite.com (public production only). This workflow is independent of Vercel deployment and does not build or publish the application.

## Lighthouse baseline

The production-audit workflow runs on pull requests affecting its configuration, the named audit development branch, manual dispatch, and a weekly schedule once merged into the default branch. The initial run uses Ubuntu 24.04, Node 22, runner Chrome and Lighthouse CI 0.16.1. Desktop and mobile run independently, three navigations per route across six public routes. Reports and assertion output are retained for 14 days in GitHub Actions; no temporary public Lighthouse storage or deployment credentials are used. Reports are accessible according to repository permissions.

Targets (median of each route/device): performance 95, accessibility/best practices/SEO 100, LCP <= 2500 ms, CLS <= 0.1, TBT <= 200 ms. Targets are warnings during baseline collection, not release gates. Collection failures fail the job. No contact form submissions or consent opt-in are intended. Ordinary page requests may still appear in server logs.

These are synthetic measurements, not field Core Web Vitals or proof of WCAG conformance. TBT is not INP. Runner hardware, network, Chrome version and current deployment affect results. Compare like-for-like runs. Interaction tests, axe-core and field INP remain separate work.

## Running and reviewing

Open Actions > Live production audit, select a run, inspect both matrix jobs and download the device-specific artefacts. Review individual JSON/HTML reports and assertion warnings, prioritising reproducible issues. Manual dispatch and scheduled runs become available after the workflow exists on main. During development the explicit audit branch push trigger provides initial execution. Do not merge or change production without owner approval.

Upstream configuration: https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md
