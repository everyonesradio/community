---
name: everyone-consulting-proposal
description: >-
  Draft an Everyone consulting proposal or scope for AI & product consulting or product development:
  the client's problem, the outcome, which package (AI Audit, Product Sprint, Fractional Product
  Lead) or a custom scope, timeline, what they get, how they pay (fixed fee, retainer, or a
  partnership with a reduced fee plus equity for startups we want to back), IP terms, and next step.
  Use when George asks to "write a proposal", "scope this engagement", "reply to this inbound",
  "offer them a partnership", or turn call notes into a quote for an artist, label, or music-tech
  company.
---

# Consulting proposal

Consulting is Everyone's revenue engine (`docs/vision.md`). A good proposal is short, specific, and makes saying yes easy.

## Inputs

Call notes or the inbound message, who the client is (artist/manager, label/distributor, music-tech startup), and any budget or deadline. If something important is missing, list it as a question at the end rather than guessing.

## Pick the shape

Start from the path in `src/data/services.ts` (strategy, build, run). A client can take one step or several in order:

- **01 Strategy · AI & Product Audit** (2 weeks): they don't know where AI or product work fits. Output: opportunities ranked by effort, risk and payoff, a roadmap, a recommended first build.
- **02 Build · Product Sprint** (4–6 weeks): a known problem that needs a working prototype tested with real artists or fans.
- **03 Build · Integrations & Infrastructure** (scoped): connecting streaming, live, analytics or metadata services; pipelines, dashboards, artist and label infrastructure. Still name the outcome and the end date.
- **04 Run · Fractional Product Lead** (monthly): a team that needs senior product leadership, or someone to look after what we built after launch.

## Structure (one page)

1. **What you told us.** Their problem in their words, two or three sentences.
2. **What we'll do.** The package or scope, in plain steps.
3. **What you get.** Concrete deliverables (doc, prototype, code, roadmap, weekly demos).
4. **Timeline.** Start, milestones, end.
5. **Price.** Fixed for audits and sprints; monthly for fractional. Leave a placeholder for George if not given; never invent a number. If George has chosen to offer a partnership, add the partnership terms here (see below).
6. **Ownership.** The client owns what we build for them. Open source only if they choose it. Anything we reuse from Everyone's open-source products stays under its license.
7. **Next step.** One action: "Reply to confirm and we'll book the kickoff for <date>."

## Partnerships

Regular fees are the default. A partnership is an **extra option George chooses to offer** to a startup he wants to back long term. Never offer one on your own, and never to artists or labels (they pay regular fees).

A partnership offer states:

- The regular price, and the reduced fee under the partnership.
- The equity: a small minority stake, `[George to confirm]` size, vesting with delivery (cliff, then over the engagement).
- No board seat by default; any advisory role named explicitly.
- That Everyone discloses the stake and will still give advice that doesn't favor it.
- That terms are reviewed by the startup's lawyer before work starts.

Background and guardrails: `docs/research/partnership-consulting.md`.

## Voice

Follow `everyone-writing`. No agency fluff ("best-in-class", "holistic", "end-to-end solutions"). Show we know music: name the platforms, data and workflows involved.

## Don't

- Commit George to dates, prices or people he hasn't confirmed. Mark them `[George to confirm]`.
- Put client names, numbers or notes in this public repo. Proposals live in George's docs, not here.
