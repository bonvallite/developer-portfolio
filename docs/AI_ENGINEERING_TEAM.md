# JRV AI Engineering Team

Updated 5 December 2026. Proposed reconciliation of draft PR #121 (`3c140168f276196b5df118382aaa720b12163b93`) onto main `b84e52872db86bd06fd6fa382f304bbd329dde7e`, following the published JRV Design System v1.16 release (PR #125). Development configuration only; no deployment or installation into ChatGPT. The earlier eight-role and ten-role drafts remain in Git history.

## Organisation

```text
LEAD ENGINEERING AGENT (primary coordinator)
  FRONTEND
    nextjs_react_engineer
    ui_ux_design_engineer
    gsap_animation_engineer
  QUALITY & DISCOVERY
    performance_engineer
    accessibility_engineer
    technical_seo_engineer
    security_engineer
    qa_testing_engineer
  OPERATIONS
    vercel_devops_engineer
    documentation_engineer
```

Ten custom TOML definitions live in `../.codex/agents/`; the lead is governed by [AGENTS.md](../AGENTS.md), not an eleventh spawned role. A compatible trusted local Codex client can discover these definitions. `[agents]` requests at most four concurrently open spawned threads, excluding the primary. Three or four is the normal substantial-task team; use fewer for narrow tasks, sequence wider reviews, and close finished threads before opening more. No nested spawning by instruction; do not claim a universal runtime nesting guarantee. Effective availability and concurrency require runtime verification.

Performance, accessibility and security are review-only by instruction. Current Codex custom-agent files inherit the parent's permissions, provider and MCP servers; `sandbox_mode` in a role file does not override the parent. No role declares a separate sandbox, model, approval policy or new tool access. For enforced read-only access, start a separate read-only parent session or equivalent enforced permission profile; do not treat a writable parent session as independently sandboxing reviewers. If evidence requires writing artefacts or broader access, the lead/QA may run approved tests separately and provide the results. No permission escalation by specialists.

| Specialist | Scope | Typical output |
| --- | --- | --- |
| Next.js & React Engineer | App Router, components, TypeScript, Node.js APIs, public fictional commerce examples | Scoped implementation and contract tests |
| UI/UX Design Engineer | Responsive layout, JRV tokens, typography, mobile; Impeccable-informed critique/audit/polish when available | Scoped component changes and design evidence |
| GSAP Animation Engineer | Scoped motion, GSAP React lifecycle, reduced motion | Motion implementation and regression scenarios |
| Performance Engineer | LCP, INP, CLS, Lighthouse, bundles, images, caching | Measured findings and testable recommendations |
| Accessibility Engineer | WCAG 2.2 AA-oriented review, keyboard, focus, screen readers | Independent findings with criterion and reproduction |
| Technical SEO Engineer | Rendered metadata, sitemap, canonicals, structured data, discoverability | Scoped SEO changes and verification |
| Security Engineer | Defensive security, dependencies, consent, publication and secrets boundaries | Independent risk register |
| QA & Testing Engineer | Existing Node/Python tests, Playwright and regression checks | Exact-head test evidence |
| Vercel & DevOps Engineer | GitHub Actions, preview, logs, recovery and release readiness | Deployment/CI evidence and scoped proposals |
| Documentation Engineer | Source notes, design standards, architecture, changelogs | Maintained records verified against behaviour |

## Scope and migration

The original eight-role draft is preserved in Git history; the architect is now the lead, frontend is divided among Next.js, UI/UX, GSAP and accessibility, QA/security are refined, and SEO and DevOps are distinct. Standalone Shopify and backend roles are not loaded in this portfolio-specific roster: Node.js and independently authored fictional commerce/integration examples are assigned to the Next.js engineer with appropriate current domain guidance. Actual private Shopify and Worker changes require a separate explicitly authorised private workspace. Existing private theme governance is mandatory: read the exact target theme's pa-theme-changelog, relevant source, inline documentation and archives before each edit; document and verify all affected source/comments and the private changelog afterwards (date, theme ID, paths, what, why, validation). Preserve unpublished development and approval gates. Never copy confidential records or private code into this public repo.

## Released baseline and evidence

Read [JRV Design System](JRV_DESIGN_SYSTEM.md), [production audit](PRODUCTION_AUDIT.md), [GSAP integration](GSAP_INTEGRATION.md), and the current root changelog before work. PR #125 published v1.16 at merge `f33ac3793d99404cfd6a5a4dd6e73ee7d3cd625b`. Main `b84e52872db86bd06fd6fa382f304bbd329dde7e` records the completed live Lighthouse audit. Preserve the ten canonical tokens, approved light surfaces, native/static fallbacks, genuine local demo interactions, accessibility, reduced motion and privacy/consent protections. The owner accepted residual Hallmark findings for v1.16 only; do not claim a strict pass, bypass the checker, or apply a standing waiver. Prior release checks are historical evidence, not validation of an agent-generated patch. No design rule or runtime file is changed by this reconciliation, so the design guide version and release history stay intact.

## Routing and ownership

| Task | First parallel wave (maximum four) | Follow-up |
| --- | --- | --- |
| Homepage optimisation | Next.js, Performance, Accessibility, Technical SEO | UI/UX or GSAP for assigned fixes; QA, security, documentation as applicable |
| Motion or interaction | GSAP, UI/UX, Accessibility, Performance | Next.js integration, QA, documentation |
| API or fictional commerce integration | Next.js, Security, QA, Performance | DevOps and documentation |
| SEO and discoverability | Technical SEO, Next.js, Performance | QA and documentation |
| Release readiness | QA, Security, Performance, Vercel & DevOps | Accessibility/SEO where affected; documentation and lead approval gate |

The lead maps architecture and dependencies first, sets acceptance criteria, assigns each shared file to one owner and resolves conflicts. Use disjoint file assignments or separate worktrees. Independent read-only investigation can run in parallel; write to shared files sequentially. Do not start specialists only to fill the cap. For enforced read-only review of a writable candidate, use a separate restricted session before/after implementation.

## UI/UX design review tools

The UI/UX Design Engineer owns Impeccable routing within the existing ten-role roster and four-thread cap. The maintained JRV Design System is authoritative; Impeccable supplements craft and UX review, Hallmark supplies independent heuristic findings, and GoogleChrome Modern Web Guidance informs browser implementation. Use current, available skill instructions for critique, audit or polish only within the lead's approved scope. Check runtime skill discovery/version before invocation and load the relevant project context. Preserve the released palette, approved exceptions, functional studios, consent, accessible native behaviour and factual copy; a detector finding alone does not authorise a redesign, suppression or waiver. Review desktop/mobile evidence and hand off to independent QA/accessibility as applicable.

Impeccable 4.3.1 was available in the ChatGPT skill inventory on 5 December 2026; that does not establish installation or discovery in Codex. The role contains conditional guidance only, no vendored skill, dependency, executable, hooks, workflow or new permission. If unavailable, record the limitation and perform a labelled manual review; never claim a skill run. Installation, downloading tools and hooks require separate approval. Do not treat v1.16 Hallmark acceptance as a permanent waiver.

## Delivery workflow

1. Confirm the exact repository/ref, current release, recovery reference and user-approved scope; read AGENTS.md, ENGINEERING_STANDARDS.md, relevant source, comments and changelog.
2. Delegate bounded independent investigations with expected outputs and verify supporting evidence. Resolve architecture, design and ownership before implementation.
3. Implement only approved scoped changes. Preserve existing app/ layout, design tokens, native and static fallback behaviour, consent, case studies and source-safety boundaries. Consult current GoogleChrome Modern Web Guidance for browser-facing decisions and official platform docs for version-specific APIs.
4. Run appropriate local tests when the environment supports them. Independently review the integrated candidate. Record exact commands, outcomes, blockers and untested platforms. Do not substitute a passing build for browser or accessibility QA, or local synthetic metrics for field Core Web Vitals.
5. Lead prepares a local patch or draft GitHub PR, verifies affected inline documentation, changelog and design-system history. Push only when authorised; existing Git integration can create a Vercel Preview automatically. After authorised publication, verify exact-head CI and preview, resolve failures and document evidence. Do not enable new CI workflows, providers or billing as part of role setup.
6. Obtain separate explicit owner approval before merging or deploying. DevOps verifies the approved SHA, target and recovery reference; lead coordinates release. Record actual production validation and release documentation. No specialist independently deploys.
7. Report which agents actually ran, their evidence, changes, test results, residual risks and handoff. If spawning is unavailable, the lead may carry out labelled workstreams itself, not claim independent agent execution.

## Existing stack and tooling

The repository uses the Next.js App Router under `app/`, React, TypeScript, Node.js, GSAP/@gsap/react, CSS and Tailwind tooling, native Node test runner, Python unittest, and Playwright browser checks in existing portfolio CI. Existing release records also document Hallmark, axe and Lighthouse audits; inspect the applicable workflow and exact-head results before claiming coverage. GitHub Actions and Vercel supply the review and deployment process. Keep existing maintained documentation and root CHANGELOG.md. No source move to src/, dependency migration, new GitHub workflow or application feature is included in this configuration change.

Vitest, Dependabot, CodeQL and Vercel Agent are not provisioned by this patch. Check actual existing coverage, plan/permissions, security and cost before proposing scoped changes. Do not enable paid services, tracking or secrets automatically.

## Activation and runtime validation

In a compatible local Codex CLI or desktop client, open the trusted candidate checkout and begin a new session. Do not trust an unreviewed project or relax existing approvals. Request a review like:

> Act as the Lead Engineering Agent. Confirm the effective project configuration and role discovery. In a read-only parent session, delegate two independent reviews to performance_engineer and accessibility_engineer. Return actual role names, paths, evidence and blockers. Do not edit, push, merge or deploy.

Then request four independent named reviews and verify observed open child threads, effective permissions and closure before further delegation. Do not create a fifth child deliberately if the active client or managed policy disallows it; verify effective limit using the runtime's status/evidence or a controlled safe smoke test. Check no recursive delegation, shared-file ownership and release restrictions. If the client cannot discover custom roles, use built-in agents with explicit role briefs or sequential labelled workstreams and report the limitation. No model overrides, API credentials or MCP servers are configured.

Mobile: Codex Remote can control a compatible paired desktop host. Open the reviewed candidate on that host and use a new trusted session. Alternatively, if workspace access permits, prepare/publish a Codex Cloud environment on web/desktop and start a mobile task in it. Cloud support for these project-local custom definitions is not established by the local-client documentation; confirm actual discovery before claiming activation. A GitHub connector or standard ChatGPT chat does not load local Codex definitions or enforce the four-thread cap.

## Structural validation

Run `python3 -m unittest discover -s tests/python -p test_agent_configuration.py -v`. The existing Python 3.12 CI discovery includes the new test without workflow changes. It parses eleven TOML files, checks ten names, required fields, reviewer instructions, the configured four-child cap, inherited settings and documentation scope. It cannot prove Codex runtime discovery, permissions, orchestration or actual concurrency. The initial reconciled candidate had a READY preview and two stale Node release-documentation assertions failed; Python and downstream browser checks were skipped. The follow-up corrects only those assertions and adds a structural check for optional Impeccable routing. Exact-head CI, preview and runtime smoke tests for the follow-up remain pending.

References checked 5 December 2026: [OpenAI custom Codex agents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), [upstream schema](https://github.com/openai/codex/blob/main/codex-rs/core/config.schema.json), [Codex Cloud](https://help.openai.com/en/articles/20001545-using-codex-cloud), and [GoogleChrome Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance).
