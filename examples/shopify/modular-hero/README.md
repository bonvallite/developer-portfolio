# Modular hero reference

Original educational Shopify theme fragment, not a complete installable theme or client export. Intended for integration into a compatible Online Store 2.0 theme. Static groups hold repeatable slides. Theme Check and development-store validation are pending.

## Campaign scheduling
Persist campaign_enabled, starts_at and ends_at only. Use canonical YYYY-MM-DD dates, start inclusive and end exclusive. The section derives visibility from Liquid's render date. Missing, reversed or non-canonical windows are intended to fall back to evergreen. Shopify date parsing, timezone, caching and editor behaviour require development-store verification; no UTC guarantee is made.
