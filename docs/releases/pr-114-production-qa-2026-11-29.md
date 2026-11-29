# PR #114 — Production QA release record

**Date:** 29 November 2026  
**Repository:** `bonvallite/developer-portfolio`  
**PR:** https://github.com/bonvallite/developer-portfolio/pull/114  
**Production:** https://www.jrvallite.com  
**Merge commit:** `e49c637f20e2931cd459595ef4569477ea49cadb`  
**Vercel production deployment:** `dpl_8ptQdp8SntZhBavkuDfQN898UsDe` (`READY`)  
**Scope:** four portfolio service pages, not a Shopify merchant theme change.

## Release verification

Vercel reported the deployment at `READY` with `www.jrvallite.com` and `jrvallite.com` assigned and no alias error. The exact PR head `11304e624f938712e521e9d02eeefbd4115711b4` passed GitHub Actions workflow run `46257043922`, including `validate` and `case-study-browser-qa` jobs, before merge. No merge-commit workflow run was found when checked; don't represent the earlier PR tests as a separate merge-commit CI run.

## Live browser checks

An isolated Vercel sandbox executed Playwright Chromium against the production domain. Checked each of `/shopify-developer`, `/shopify-app-development`, `/ecommerce-management`, and `/shopify-cro` at 1440 × 900, 390 × 844, and 320 × 700 viewports: **12 route/viewport combinations**.

- All 12 responses were HTTP 200, with five FAQ `details` controls per page.
- Focusing the first summary on each page showed a solid focus outline; Enter opened then closed it, and Space opened it.
- All four pages rendered `Problems I solve`, `What you can receive`, and `Frequently asked questions`, as well as matching canonical URLs.
- The viewport-width checks detected no document-level horizontal overflow and no uncaught `pageerror` exceptions in the tested sessions.
- At the 390 px viewport, each page had one H1, expected project/hiring `mailto:hello@jrvallite.com` links, a privacy link, and no empty or `#` placeholder links. All measured FAQ summary heights were at least 56 CSS pixels.

## Boundaries and next steps

The test checked key functional and responsive behaviours, **not** a full manual visual comparison at every breakpoint, screen-reader experience, colour contrast audit, third-party destination behaviour, or exhaustive cross-browser compatibility. No user-facing code changed during this documentation update. Future service changes should add durable live browser checks to CI if regular production regression assurance is desired.
