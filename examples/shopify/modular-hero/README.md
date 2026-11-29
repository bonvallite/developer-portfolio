# Modular hero reference

Original educational Shopify theme fragment, not a complete installable theme or client export. Intended for integration into a compatible Online Store 2.0 theme. Static groups hold repeatable slides. Theme Check and development-store validation are pending.

## Campaign scheduling
Persist campaign_enabled, starts_at and ends_at only. Use canonical YYYY-MM-DD dates, start inclusive and end exclusive. The section derives visibility from Liquid's render date. Missing, reversed or non-canonical windows are intended to fall back to evergreen. Shopify date parsing, timezone, caching and editor behaviour require development-store verification; no UTC guarantee is made.

## Resource binding
Choose Manual, Product, Collection or Campaign metaobject per slide. Explicit resource selection precedes closest.product or closest.collection context. Nonblank heading, image and button link settings override resource defaults; compatible dynamic sources can populate those settings in the editor. Clear preset headings to use resource headings. Product/collection custom.hero_heading is optional single-line text. Campaign requires a storefront-accessible hero_campaign definition with heading (single-line text), image (image-only file reference) and link (URL) fields. Definitions and context availability must be verified in a development store. Missing resources render only available manual content. CTA label remains merchant-controlled.

## Static validation
The minimal layout, settings schema and three JSON templates are lint fixtures, not a complete production theme. Run `npx --yes @shopify/cli@latest theme check --path examples/shopify/modular-hero` from the repository root. The dedicated workflow runs on reference changes without store credentials. CLI version is currently floating; pin after verifying a compatible release. Runtime validation remains separate.
