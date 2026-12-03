# Instructions for future contributors and code assistants

This repository is the **public JRV developer portfolio**, not a Peter Augustus Shopify theme.

For every portfolio UI, visual, CSS, diagram, component styling, favicon, or branding change:

1. **Before editing**, read [the maintained JRV Design System](docs/JRV_DESIGN_SYSTEM.md), `CHANGELOG.md`, relevant source, and existing inline comments. Confirm the target branch and publication status.
2. Use the `:root` palette in `app/globals.css`; the site's Obsidian, Electric Teal, and Ember colours and the permitted light-paper/editorial exceptions are documented in the guide.
3. In the **same change**, update `docs/JRV_DESIGN_SYSTEM.md` when tokens, usage, route exceptions, or brand rules change. Add a dated design-system history entry and update relevant source comments plus `CHANGELOG.md`.
4. Validate with project tests, public safety scan, TypeScript/build checks, and desktop/mobile browser QA for visual work. The palette unit test catches undocumented root token changes.
5. PR #96 was published on 22 November 2026 and **PR #100 was explicitly approved, merged and published 23 November 2026**. Keep any future feature PR unmerged and leave production unchanged without its own express release approval. Do not restore retired original résumé files, introduce private client code, or disable consent protections. Preserve both the original CartonCloud story and the new distinct engineering route.

Other work follows [ENGINEERING_STANDARDS.md](ENGINEERING_STANDARDS.md) and [CONTRIBUTING.md](CONTRIBUTING.md). Peter Augustus Shopify theme changes instead follow the private `pa-theme-changelog`, exact theme ID, source documentation, and private GitHub backup process.

## Main AI Agent and specialist team

Use the [AI engineering team protocol](docs/AI_ENGINEERING_TEAM.md) for multi-step development and audits. The primary agent is the coordinator; eight project-scoped specialists live in `.codex/agents/`. When the runtime supports delegation, use all relevant independent specialists for substantial tasks, with a ceiling of eight concurrent child threads and no recursive delegation. Small tasks should stay with the main agent. Do not imply agents have run if the runtime lacks spawning.

Before delegation, confirm target/ref, read the relevant governance files, define acceptance criteria, assign disjoint file ownership, and keep write tasks separate from read-only investigations. Collect evidence, resolve conflicts centrally, have QA and security/performance reviewers independently inspect the candidate as applicable, and verify documentation. Only the primary agent assembles the draft change and requests release approval; no specialist merges or deploys. The existing production approval and public/private boundaries remain authoritative.

For all applicable frontend work, consult current [GoogleChrome Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) and verify browser support, accessible fallbacks, and measured effects; do not claim the official CLI scanner ran unless it actually did.

Use Australian English.
