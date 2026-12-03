# JRV AI Engineering Team

Date: 3 December 2026. Status: proposed project configuration, pending exact-head CI and a compatible Codex runtime smoke test. This repository is the public portfolio. The team is an engineering workflow, not an application feature, and adds no browser code, API calls, packages or persistent agents.

## Organisation

```text
MAIN AI AGENT (primary coordinator)
├── 1. project_architect        — System architecture and planning
├── 2. frontend_developer      — React, Next.js, CSS, GSAP
├── 3. shopify_developer       — Liquid, JSON templates, sections
├── 4. backend_developer       — Cloudflare Workers, APIs, webhooks
├── 5. qa_engineer             — Testing and regression checks
├── 6. performance_engineer    — Core Web Vitals and optimisation
├── 7. security_auditor         — Security and dependency reviews
└── 8. documentation_engineer  — Changelogs and technical documentation
```

Each specialist has a standalone TOML file in `../.codex/agents/`. `../.codex/config.toml` enables delegation and sets a maximum of eight concurrent child threads. The root is not an additional child configuration. Roles inherit the active model and environment; architecture, performance and security explicitly request read-only sandbox mode. Other roles inherit the session's existing access; their assigned scope restricts their work. Role prompts are not a security boundary and do not create connector access or expand authorisation. No model/API credentials or new MCP servers are configured.

## Routing

| Work | Required specialists when applicable |
| --- | --- |
| Portfolio UI or GSAP | Architect for large changes, frontend, QA, performance, security/privacy, documentation |
| Shopify theme or examples | Shopify, frontend where relevant, QA, performance, security, documentation; architect for structural changes |
| Worker or webhook integration | Architect, backend, QA, security, documentation; Shopify for Shopify contracts, performance for latency |
| Accessibility review | Frontend, QA, documentation; performance if motion/rendering is affected |
| Performance baseline | Performance, QA, frontend/backend for dependency evidence, documentation |
| Full release readiness | Main, relevant implementers, independent QA, security, performance where affected, documentation |

Do not spawn irrelevant agents simply to fill the limit. All eight may collaborate on a major cross-stack review, with independent read-only exploration in parallel and implementation gated by the plan. No nested agent spawning in this project protocol.

## Execution and ownership

1. Main verifies the target branch/commit, current publication status, governance and owner-approved scope. For separately authorised private Shopify work, check exact theme ID/role and read its changelog/source/comments before any edit. Keep private work out of this public repository.
2. Architect and relevant read-only specialists map risks and acceptance criteria concurrently when useful. The main agent resolves dependencies, assigns non-overlapping file ownership and identifies tests and recovery requirements.
3. Developer roles implement only assigned changes in isolated worktrees or disjoint files; no concurrent writes to shared files. If two roles need the same file, sequence or give it one owner. Keep tests independent; coordinate documentation and the single final changelog record centrally. All frontend work uses current [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) when applicable, with existing browser support and progressive enhancement preserved.
4. QA validates the integrated candidate rather than isolated patches alone. Security and performance independently assess relevant changes. For an exact-head release candidate, record actual test status, evidence and missing checks. Never downgrade failing tests or infer field performance from local timing.
5. Documentation reviews inline explanations, design history if affected, changelog and release evidence. The main agent reconciles findings, re-reads saved files, and prepares the draft PR. No merge, deploy, publication, secret access or external mutation outside the user's specific authorisation. Obtain separate explicit release approval.
6. Report the real agent roster, which specialists actually ran, their evidence/results, unresolved blockers and the next review gate. If delegation is unavailable, the primary may carry out labelled workstreams itself; do not call those independent agent runs.

## Using the team

Open this repository on the branch containing the configuration in a compatible Codex session that trusts the project. Ask, for example:

> Review this branch using the relevant engineering specialists. Have the architect map the dependency graph; delegate separate investigations to frontend, QA, performance and security. Have documentation check the records. Integrate the results and prepare a draft only. Do not merge or deploy.

Use eight specialists for broad reviews spanning both Shopify and backend contracts as well as the frontend. Do not launch all eight against the same files. A standard ChatGPT chat may not expose the subagent launcher or load project TOML; this configuration does not install agents into ChatGPT account settings. In that case report the limitation and use the protocol as guidance, not as proof of independent execution. No paid API, agent host or Vercel agent deployment is provisioned by this change.

## Validation

The Python test in `../tests/python/test_agent_configuration.py` parses the nine TOML files and checks eight distinct role names, required fields, read-only reviewer mode, concurrency and documented coordination. The existing Python CI discovery runs it without additional packages (Python 3.12). This validates configuration structure, not runtime agent discovery or execution.

The runtime smoke test is separate: from the trusted candidate checkout, request a read-only review using the architect and QA roles; confirm actual agent names and returned independent evidence, then exercise an eight-role read-only planning task without writes. Check that a conflicting write request is refused or sequenced and that restricted tasks remain within scope. Record actual outcomes; do not assume role instructions enforce permissions. Production and PRs #119/#120 remain separate.

Reference: [OpenAI custom Codex agents](https://developers.openai.com/codex/subagents) and [configuration reference](https://developers.openai.com/codex/config-reference), consulted 3 December 2026.
