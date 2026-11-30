---
name: everyone-studio-proposal
description: >-
  Draft an Everyone Studio proposal or scope for AI & product consulting or product development:
  the client's problem, the outcome, which package (AI Audit, Product Sprint, Fractional Product
  Lead) or a custom scope, timeline, what they get, IP terms, and next step. Use when George asks
  to "write a proposal", "scope this engagement", "reply to this inbound", or turn call notes into
  a quote for an artist, label, or music-tech company.
---

# Studio proposal

Everyone Studio is the revenue engine (`docs/vision.md`). A good proposal is short, specific, and makes saying yes easy.

## Inputs

Call notes or the inbound message, who the client is (artist/manager, label/distributor, music-tech startup), and any budget or deadline. If something important is missing, list it as a question at the end rather than guessing.

## Pick the shape

Start from the packages in `src/data/services.ts` and adapt:

- **AI Audit** (2 weeks): they don't know where AI fits. Output: prioritized opportunities, effort, risk, a recommended first build.
- **Product Sprint** (4–6 weeks): a known problem that needs a working prototype tested with real artists or fans.
- **Fractional Product Lead** (monthly): a team that needs senior product leadership.
- **Custom**: integrations, MVPs, infrastructure. Still name the outcome and the end date.

## Structure (one page)

1. **What you told us.** Their problem in their words, two or three sentences.
2. **What we'll do.** The package or scope, in plain steps.
3. **What you get.** Concrete deliverables (doc, prototype, code, roadmap, weekly demos).
4. **Timeline.** Start, milestones, end.
5. **Price.** Fixed for audits and sprints; monthly for fractional. Leave a placeholder for George if not given; never invent a number.
6. **Ownership.** The client owns what we build for them. Open source only if they choose it. Anything we reuse from Everyone's open-source products stays under its license.
7. **Next step.** One action: "Reply to confirm and we'll book the kickoff for <date>."

## Voice

Follow `everyone-writing`. No agency fluff ("best-in-class", "holistic", "end-to-end solutions"). Show we know music: name the platforms, data and workflows involved.

## Don't

- Commit George to dates, prices or people he hasn't confirmed. Mark them `[George to confirm]`.
- Put client names, numbers or notes in this public repo. Proposals live in George's docs, not here.
