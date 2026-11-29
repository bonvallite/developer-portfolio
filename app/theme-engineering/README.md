# Theme Engineering Lab

Route: `/theme-engineering`. This portfolio demonstration uses fictional catalogue data and local React state; it does not connect to Shopify or reproduce client source code.

## Architecture

- Service-led hero and anchor navigation inherit the canonical JRV palette.
- HeroSimulator: independent nested slides, static group examples, template instances, source inspection and UTC campaign selection. Local simulation only.

- EngineeringLab: editable section settings and illustrative JSON.
- CodeExplorer: Liquid, schema, blocks, template configuration and replayable data flow.
- VisualEngineering: original wireframes, SVG product studies and independent section instances.
- FeatureLab: collection filtering, structured content, UTC campaign simulation and editor lifecycle examples.
- GSAP and useGSAP scope animations to components; reduced-motion preferences are respected by animation guards.

## Validation

Run `npm run build` and `npx tsc --noEmit`. With Playwright and Chromium installed, start the production server and run `node tests/theme-engineering/browser-qa.mjs`. The dedicated GitHub Actions workflow runs these browser checks on relevant PR changes.

On 29 November 2026, commit `1baa98e` passed portfolio validation, existing browser regression tests and dedicated browser QA. Vercel preview reported READY for that commit. Manual visual review and production verification remain separate release gates. Documentation changes require fresh CI verification before release.

## Limitations

Examples are educational, not drop-in Shopify implementations. Campaign dates are simulated; production requires timezone, cache and invalid-input validation. The browser suite does not establish full accessibility compliance or validate every animation frame. Existing portfolio projects are retained.

## Actual reference explorer
The static route reads an explicit allowlist of original Liquid, JSON and documentation files at build time and passes text to ReferenceExplorer. No runtime filesystem requests or Liquid execution. Initial reference commit cd6d99f passed Theme Check run 46219468771; current candidate build and browser validation pending. Existing simulations remain illustrative.

ReferenceExplorer adds seven manually selectable stages, scoped GSAP replay, stop control, reduced-motion final-stage shortcut and source anchors resolved from actual file text. The trace explains execution rather than evaluating Liquid. Exact-head browser checks pending.

Regression run 46220065209 compiled successfully but failed the single-container palette locator after the reference explorer added a second lab. Updated QA checks both containers, exact source text for eight files, keyboard stage selection, highlights, reduced motion, full replay and stop. New CI pending.
