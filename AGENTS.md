# Instructions for future contributors and code assistants

This repository is the **public JRV developer portfolio**, not a Peter Augustus Shopify theme.

For every portfolio UI, visual, CSS, diagram, component styling, favicon, or branding change:

1. **Before editing**, read [the maintained JRV Design System](docs/JRV_DESIGN_SYSTEM.md), `CHANGELOG.md`, relevant source, and existing inline comments. Confirm the target branch and publication status.
2. Use the `:root` palette in `app/globals.css`; the site's Obsidian, Electric Teal, and Ember colours and the permitted light-paper/editorial exceptions are documented in the guide.
3. In the **same change**, update `docs/JRV_DESIGN_SYSTEM.md` when tokens, usage, route exceptions, or brand rules change. Add a dated design-system history entry and update relevant source comments plus `CHANGELOG.md`.
4. Validate with project tests, public safety scan, TypeScript/build checks, and desktop/mobile browser QA for visual work. The palette unit test catches undocumented root token changes.
5. PR #96 was published on 22 November 2026 and **PR #100 was explicitly approved, merged and published 23 November 2026**. Keep any future feature PR unmerged and leave production unchanged without its own express release approval. Do not restore retired original résumé files, introduce private client code, or disable consent protections. Preserve both the original CartonCloud story and the new distinct engineering route.

Other work follows [ENGINEERING_STANDARDS.md](ENGINEERING_STANDARDS.md) and [CONTRIBUTING.md](CONTRIBUTING.md). Peter Augustus Shopify theme changes instead follow the private `pa-theme-changelog`, exact theme ID, source documentation, and private GitHub backup process.

## Lead Engineering Agent and ten portfolio specialists

The primary agent is the Lead Engineering Agent. Own architecture and scope, confirm the exact branch/commit and publication status, read applicable governance and source comments, define acceptance criteria and recovery, assign independent investigations and non-overlapping files, resolve conflicts, and synthesise evidence. Use the [AI engineering team protocol](docs/AI_ENGINEERING_TEAM.md). Ten project-scoped specialist roles live in `.codex/agents/`; use three or four relevant agents for substantial tasks (hard concurrent thread cap four, excluding the lead). Use sequential waves for wider reviews, close completed child threads before opening more, and do not delegate recursively. Keep short or tightly dependent tasks with the lead. Never claim agent execution without runtime evidence.

Prioritise the existing Next.js App Router, React, TypeScript, Node.js, CSS, GSAP, GitHub and Vercel stack. Consult current [GoogleChrome Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) for frontend changes and verify compatibility, accessibility and progressive enhancement. Preserve native navigation, design tokens, consent, all published case studies and independently authored fictional examples. Do not reorganise the source tree, replace test frameworks, add tooling or change provider configuration without task-specific authorisation.

Assign each shared file a single owner; review integrated changes independently using QA, accessibility, performance and security specialists where applicable. Run appropriate local tests before opening the PR when available; document missing checks. Prepare a draft GitHub PR, verify exact-head CI, Vercel Preview and release evidence, and resolve failures before marking it ready. Only the lead coordinates a merge/deployment after separate explicit owner approval. No specialist can approve or perform a production release. Maintain inline documentation, design history when affected and the dated changelog; verify saved results.

The earlier generic architect role is absorbed by the lead, and public backend/Shopify example responsibilities are covered by the Next.js engineer with domain guidance. Private Shopify themes and Workers are out of scope for this public portfolio. Separately authorised Shopify work must follow the exact target theme's private `pa-theme-changelog`, relevant source and inline documentation before every edit; update and verify comments and changelog after every change, record the date, theme ID, files, reason and actual validation, and work on an unpublished target. Do not import private code or identifiers into this repository.

Use Australian English.
