# Approved Black Friday campaign animation specification

Approved 11 December 2026. Implementation and production validation pending. Applies to the shared homepage case study and /projects/black-friday-case-study. Preserve all existing content, metrics, simulations, chapters, portfolio projects and consent protections. No merchant code or confidential prices.

## Visual contract
13 December 2026 update: the shared introduction omits the generated food image. The storyboard and illustrative technical diagrams apply as documented below.

Use existing JRV tokens: Obsidian #0B1419, surface #122B34, muted #A9C1C3, teal #38C7BC, light teal #8CE3DA, Ember #F28C52, light Ember #FFB58B, border #365B63. Dark panels, readable labels, tabular numerals, rounded tracks, generous spacing. No new dependencies.

## Motion storyboard
- Highest recorded sales month: +0.0% to +227.4%, 2.2 seconds, power3.out. Muted to teal to Ember. Lead first, supporting KPIs follow.
- All displayed performance metrics: 1.8 seconds, 100 ms stagger, preserve sign, decimal precision and exact final value. Dates, identifiers and static reference tables stay static. Reserve final text width. Accessible final value remains available throughout.
- How we launched: Monday-first November 2026 calendar, 30 cells, approximately 220 ms per day, 6.6 seconds total. Highlight verified early-access milestones 9–10 November, public launch 16 November, main campaign 16–26, weekend 27–29, Cyber Monday 30. Neutral unverified days; do not imply continuous early access. Active-day outline, phase legend, progress and stage caption. Preserve original journey.
- Scheduled hero states: three selectable date windows (16–26, 27–29, 30 November). Stack configuration blocks, Brisbane date evaluation, Liquid phase selection, branching signal paths to desktop and mobile hero previews. Animate signal along connectors sequentially over approximately 1.4 seconds; preview transition 500 ms. Both devices show the same selected phase. Use illustrative generic headlines, not actual merchant artwork. Keep existing simulation and explain configured fallback outside windows.
- Coordinated pricing rollout: timeline Prepare before 16 November, Launch 16 November, campaign live through 30 November, end boundary 1 December. Three input rows Markets (target context), Catalogues (prepared promotional prices), Theme (prepared content), flowing into Shopify Rollouts and then customer storefront. Show illustrative index 100 to 75, then 100 on close, with clear disclaimer that these are not actual prices or discount rates and restoration is illustrative. 1.4-second transition. Distinguish catalogue activation from scheduled hero content changes; do not claim Rollouts schedules individual future price edits. Selectable stages.
- Campaign sign-up form performance: early access 5.3%, public 4.7%, overall 4.8%. Horizontal 0–100% tracks.
- What contributed to the month: selected range 69.1%, campaign period 64.5%, first-time customers 62.0%, Black Friday to Cyber Monday 22.7%. Independent bars, not additive; preserve existing reporting bases.
- Sales growth, indexed: November 2025 49.3, September 2026 142.9, October 2026 100, November 2026 327.4. Scale 0–350; October baseline 100.
- Email campaign evidence: weighted open 34.1%, weighted click 1.4%; retain existing campaign count and methodology.
- Commercial context: returning customer sales share 38.0%, eligible orders meeting threshold 82.8%, Online Store sales share 93.5%, trailing 12-month sales contribution 25.5%. Independent 0–100% tracks.
- Bars: 1.8 seconds, 100 ms stagger, scaleX from left, numeric count-up and muted to teal to Ember transition. Preserve existing chart labels and data.
- Sales by campaign period: clockwise doughnut starting at 12 o'clock, 2.2 seconds, centre 0 to 100%, before public launch 1–15 November 35.5% light teal, main campaign 16–26 November 41.8% teal, Black Friday to Cyber Monday 27–30 November 22.7% Ember. Animate each arc and its label together. Persistent date legend. Total 100%.

## Acceptance
Use scoped useGSAP, matchMedia, IntersectionObserver, finite playback once per mount, selection-driven updates and calendar pause and resume. Static SSR final values and complete diagrams, no JS required to read evidence. Reduced motion shows final state immediately, including preference changes mid-animation. No layout shift, repeated automatic looping, live-region chatter, tracking or private data. Keyboard controls, visible focus, mobile 320/390 and desktop 1366 widths. Preserve existing data and chart contracts; update tests deliberately for new behaviour. Run source tests, safety, TypeScript, build, browser and accessibility QA. Record actual evidence and deviations in changelog before release. This is the approved written reconstruction of the interactive conversation previews, not a claim that standalone HTML mock-ups or working animations have already been saved.
