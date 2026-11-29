# Reference theme changelog

## 2026-11-29 — Initial scaffold
- Theme ID: not assigned; standalone educational reference.
- Files: README.md, pa-theme-changelog.md.
- Purpose: isolate reference architecture from the production portfolio and establish documentation conventions.
- Validation: branch creation confirmed; Liquid and Shopify runtime validation pending.

## 2026-11-29 — Core Liquid components
- Theme ID: not assigned (educational reference).
- Files: sections/custom-hero.liquid, blocks/_hero-group.liquid, blocks/_hero-slide.liquid.
- Added fixed group selection, nested slide presets, merchant media and CTA settings, and inline dependency comments.
- Manual campaign selection retained until scheduling phase. Default Shopify block wrappers used.
- Validation: source generated with serialised JSON schemas; Theme Check and development-store execution pending.

## 2026-11-29 — Runtime campaign scheduling
- Theme ID: not assigned (educational reference).
- Files: sections/custom-hero.liquid, README.md, pa-theme-changelog.md.
- Replaced manual stored visibility with merchant date settings and derived Liquid selection; retained static group IDs and presets.
- Added canonical date round-trip guard and inclusive/exclusive boundaries; documented render-date and cache dependencies.
- Validation: schema serialised as JSON; Shopify Theme Check and runtime date boundary tests pending.

## 2026-11-29 — Resource-aware slides
- Theme ID: not assigned (educational reference).
- Files: blocks/_hero-slide.liquid, README.md, pa-theme-changelog.md.
- Added explicit source selection, product/collection selectors, closest context fallbacks, optional heading metafield and campaign metaobject selector. Manual settings override resource defaults.
- Documented required definitions, dynamic source compatibility and missing-resource behaviour inline and in README.
- Validation: serialised JSON schema; Theme Check, context propagation and development-store validation pending.

## 2026-11-29 — Static validation harness
- Theme ID: not assigned (educational reference).
- Files: .theme-check.yml, layout/theme.liquid, config/settings_schema.json, templates/index.json, templates/collection.json, templates/page.campaign.json, README.md, pa-theme-changelog.md, repository .github/workflows/shopify-reference-qa.yml.
- Added minimal lint fixtures, independent template settings and credential-free Shopify CLI Theme Check workflow. Layout comment identifies harness scope; JSON dependencies documented here and in README.
- Validation: templates generated using JSON serialisation; CI execution and Shopify runtime validation pending. CLI version floats until compatible version is verified.
