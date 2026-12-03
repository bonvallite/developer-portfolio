# JRV AI Engineering Team

Updated 3 December 2026. Proposed portfolio-specific configuration in draft PR #121, superseding the earlier eight-specialist candidate. Exact-head CI and live Codex delegation remain pending. This is development configuration, not a deployed AI service.

## Organisation

```text
LEAD ENGINEERING AGENT (primary coordinator)
├── FRONTEND
│   ├── nextjs_react_engineer
│   ├── ui_ux_design_engineer
│   └── gsap_animation_engineer
├── QUALITY & DISCOVERY
│   ├── performance_engineer
│   ├── accessibility_engineer
│   ├── technical_seo_engineer
│   ├── security_engineer
│   └── qa_testing_engineer
└── OPERATIONS
    ├── vercel_devops_engineer
    └── documentation_engineer
```

Ten custom TOML definitions live in `../.codex/agents/`; the primary lead is governed by [AGENTS.md](../AGENTS.md), not an eleventh spawned agent. All roles are available on demand, with at most four concurrently open child threads in a compatible trusted Codex session. Three or four is the normal substantial-task team; use fewer for narrow tasks, sequence wider reviews, and close finished threads before opening more. No nested spawning. Performance, accessibility and security explicitly request read-only sandbox mode; other agents inherit the user's existing permissions and may edit only assigned files. Role text is not a permission boundary.

| Specialist | Scope | Typical output |
| --- | --- | --- |
| Next.js & React Engineer | App Router, components, TypeScript, Node.js APIs, public fictional commerce examples | Scoped implementation and contract tests |
| UI/UX Design Engineer | Responsive layout, JRV tokens, typography, mobile | Component changes and design evidence |
| GSAP Animation Engineer | Scoped motion, GSAP React lifecycle, reduced motion | Motion implementation and regression scenarios |
| Performance Engineer | LCP, INP, CLS, Lighthouse, bundles, images, caching | Measured findings and testable recommendations |
| Accessibility Engineer | WCAG 2.2 AA-oriented review, keyboard, focus, screen readers | Independent findings with criterion and reproduction |
| Technical SEO Engineer | Rendered metadata, sitemap, canonicals, structured data, discoverability | Scoped SEO changes and verification |
| Security Engineer | Defensive security, dependencies, consent, publication and secrets boundaries | Independent risk register |
| QA & Testing Engineer | Existing Node/Python tests, Playwright and regression checks | Exact-head test evidence |
| Vercel & DevOps Engineer | GitHub Actions, preview, logs, recovery and release readiness | Deployment/CI evidence and scoped proposals |
| Documentation Engineer | Source notes, design standards, architecture, changelogs | Maintained records verified against behaviour |

## Scope and migration

The original eight-role draft is preserved in Git history; the architect is now the lead, frontend is divided among Next.js, UI/UX, GSAP and accessibility, QA/security are refined, and SEO and DevOps are distinct. Standalone Shopify and backend roles are not loaded in this portfolio-specific roster: Node.js and independently authored fictional commerce/integration examples are assigned to the Next.js engineer with appropriate current domain guidance. Actual private Shopify and Worker changes require a separate explicitly authorised private workspace. Existing private theme governance is mandatory: read the exact target theme's pa-theme-changelog, relevant source, inline comments and archives before each edit; document and verify all affected source/comments and the private changelog afterwards (date, theme ID, paths, what, why, validation). Preserve unpublished development and approval gates. Never copy confidential records or private code into this public repo.

## Routing and ownership

| Task | First parallel wave (maximum four) | Follow-up |
| --- | --- | --- |
| Homepage optimisation | Next.js, Performance, Accessibility, Technical SEO | UI/UX or GSAP for assigned fixes; QA, security, documentation as applicable |
| Motion or interaction | GSAP, UI/UX, Accessibility, Performance | Next.js integration, QA, documentation |
| API or fictional commerce integration | Next.js, Security, QA, Performance | DevOps and documentation |
| SEO and discoverability | Technical SEO, Next.js, Performance | QA and documentation |
| Release readiness | QA, Security, Performance, Vercel & DevOps | Accessibility/SEO where affected; documentation and lead approval gate |

The lead maps architecture and dependencies first, sets acceptance criteria, assigns each shared file to one owner and resolves conflicts. Use disjoint file assignments or separate worktrees. Independent read-only investigation can run in parallel; write to shared files sequentially. Do not start specialists only to fill the cap.

## Delivery workflow

1. Confirm the exact repository/ref, current release, recovery reference and user-approved scope; read AGENTS.md, ENGINEERING_STANDARDS.md, relevant source, comments and changelog.
2. Delegate bounded independent investigations with expected outputs and verify supporting evidence. Resolve architecture, design and ownership before implementation.
3. Implement only approved scoped changes. Preserve existing app/ layout, design tokens, native and static fallback behaviour, consent, case studies and source-safety boundaries. Consult current GoogleChrome Modern Web Guidance for browser-facing decisions and official platform docs for version-specific APIs.
4. Run appropriate local tests before opening a PR when the environment supports them. Independently review the integrated candidate. Record exact commands, outcomes, blockers and untested platforms. Do not substitute a passing build for browser or accessibility QA, or local synthetic metrics for field Core Web Vitals.
5. Lead assembles the draft GitHub PR, verifies exact-head CI and Vercel Preview, resolves failures and verifies affected inline documentation, changelog and design-system history. Preview deployments may happen automatically through existing Git integration. Do not enable new CI workflows, providers or billing as part of role setup.
6. Obtain separate explicit owner approval before merging/deploying to production. DevOps verifies the approved SHA, target and recovery reference; lead coordinates release. Record actual production validation and release documentation. No specialist independently deploys.
7. Report which agents actually ran, their evidence, changes, test results, residual risks and handoff. If spawning is unavailable, the lead may carry out labelled workstreams itself, not claim independent agent execution.

## Existing stack and proposed tooling

The repository currently uses the Next.js App Router under `app/`, React, TypeScript, Node.js, GSAP/@gsap/react, CSS and Tailwind tooling, native Node test runner, Python unittest, and Playwright browser checks in the existing portfolio CI. GitHub Actions and Vercel supply the current review and deployment process. Keep existing maintained documentation and root CHANGELOG.md. No source move to src/, dependency migration, new GitHub workflow or application feature is included in this configuration change.

axe-core, Vitest, Lighthouse CI, Dependabot, CodeQL and Vercel Agent are evaluation candidates, not enabled tools from this PR. Check existing coverage, plan/permissions, security and cost before proposing scoped changes. Use the current Node runner unless a migration is specifically justified and approved. Do not enable any paid service, new tracking or secrets automatically.

## Using the team

Open the trusted candidate checkout in a compatible Codex session and request:

> Act as the Lead Engineering Agent. Review the homepage using Next.js, Performance, Accessibility and Technical SEO specialists in parallel. Assign independent read-only investigations, consolidate evidence and plan narrow fixes. Coordinate implementation, run relevant tests, verify documentation and prepare a draft PR only. Do not merge or deploy.

This does not install custom roles in a standard ChatGPT conversation, provision an Agents API service, or add new connector permissions. Actual spawning depends on the runtime and access. No model overrides, API credentials or MCP servers are configured.

## Validation

`tests/python/test_agent_configuration.py` parses eleven TOML files with the standard library, checks ten names, required fields, read-only review roles, four-thread cap, inherited permissions and documented scope. Existing Python CI discovery runs it. This is a structural configuration test, not a Codex runtime test.

Runtime smoke test: in a trusted candidate checkout, request a read-only review with two named specialists, confirm each independent response and file evidence, then request four distinct independent reviews. Verify the lead respects thread limits, closes completed threads, resolves shared-file contention and refuses out-of-scope release requests; record actual outcomes. A full ten-role review runs in waves. Exact-head tests, live discovery and delegation remain pending until observed.

References: [OpenAI custom Codex agents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [GoogleChrome Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance). Codex configuration reference checked 3 December 2026.
