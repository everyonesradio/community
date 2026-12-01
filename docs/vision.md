# Vision

## One line

**Everyone is an open ecosystem for music and technology: a community, open-source products, and AI & product consulting that funds both, built around one idea. Artists should be able to influence, build, own and improve the technology that powers their work.**

Public line: _Music is better when everyone builds it._

## The problem

Music has a software problem. Technology made music easier to reach and harder to share: listening drifted toward isolation, and artists became tenants on platforms they don't shape. The industry waits for technology companies to decide what artists need. Most music software is built _for_ artists, rarely _with_ them, and good ideas from hackathons and side projects die because nobody tests, maintains or distributes them.

## Three identities, kept separate

| Layer            | Who / what                                      | Role                                                                        |
| ---------------- | ----------------------------------------------- | --------------------------------------------------------------------------- |
| **George Arubi** | DJ, technologist, product thinker, public voice | Personal brand, writing, keynotes. Grows on its own terms.                  |
| **Everyone**     | The organization, community and infrastructure  | Where interests become products, services, events and investments.          |
| **The products** | FanSync, Algorhythm, Playlist Archives, …       | Things people actually use, contribute to, and can build businesses around. |

Why it matters: Everyone shouldn't depend on one personality, and George's identity shouldn't be boxed into one company. Products should be able to launch, evolve, spin out or be acquired without taking Everyone with them. **Everyone is the institution, not the product.**

## The operating model: three divisions

These are a way to organize the work, not three businesses to launch at once.

| Division       | What it does                                                                                                               | Status                          |
| -------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| **Community**  | Hackathons, keynotes (Sessions), meetups, listening sessions, office hours                                                 | Phase 01                        |
| **Products**   | Open-source apps, experiments, infrastructure (APIs, SDKs), the Music API Index                                            | Now                             |
| **Consulting** | AI & product consulting, product development, music API integrations. Regular fees, plus a partnership option for startups | Now: this is the revenue engine |

There is no separate venture division. The venture ambition lives inside consulting as a way of working: long-term, and for startups we want to back, paid partly in equity (see "Consulting with skin in the game" below). Don't position Everyone as a VC firm; investing is earned through the relationships and operating experience consulting builds.

## Inspirations, and what we borrow

| Inspiration                                                | What to borrow                                                                      | What to avoid                                        |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------- |
| **A Vinyl Bar in Shibuya** (creative music software label) | Release small, playful products _like singles_: a cadence, a personality, cover art | Being only a label; we also maintain and open-source |
| **Measure of Music** (industry conference + 48h hackathon) | Keynotes, sponsors, industry education, a flagship hackathon                        | Being an annual event and nothing else               |
| **Product Hunt**                                           | Launch days, discovery, feedback, distribution                                      | Generic listings with no curation                    |

What Everyone adds that none of them have: **open infrastructure and long-term stewardship of products.**

> **Market note (to verify):** a third-party review reported that Measure of Music won't return in 2027, after ~6 years, 11,600+ registrations, 99 projects and 600+ speakers. If true, there's a gap for a recurring music-tech hackathon and talk series. Treat it as a signal, not a plan to clone it. Confirm on measureofmusic.com before quoting it anywhere.

## Who it's for

| Audience                     | What they want                                                        | What we give them                                                       |
| ---------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| **Artists, DJs, producers**  | Tools that fit how they work; ownership of fan relationships and data | A seat at the table: they write briefs, test builds, shape roadmaps     |
| **Developers, designers**    | Interesting problems, real users, a portfolio                         | Hackathons, artist feedback, a place to launch, repos to contribute to  |
| **Labels & music companies** | Talent, ideas, AI strategy                                            | Consulting, sponsored hackathons, a line to artists and builders        |
| **Founders**                 | Validation, distribution, capital                                     | Community launch, consulting, a partnership option for startups we back |

## The flywheel

```
COMMUNITY            artists & builders share needs, ideas, problems
    ↓
DISCOVERY            find gaps in existing music tech
    ↓
BUILD                consulting work, open-source contributions, hackathons
    ↓
DISTRIBUTION         launch to the community, collect feedback, improve
    ↓
STEWARDSHIP          maintain, find a sustainable model, grow alongside the best teams
    ↺  more products → more value and insight for the community
```

Example: a hackathon surfaces a problem → someone prototypes it → Everyone launches it to the community → contributors improve it → consulting helps make it sustainable → Everyone may take part of its fee as a stake in the company behind it, **by agreement**.

## Consulting with skin in the game

Consulting is how Everyone pays its way, and how it acts on the mission with paying clients.

- **Regular fees are the default.** Fixed fees for audits and sprints, retainers for fractional product leadership. That's how most clients work with us, and what covers costs.
- **Partnership is an option for startups we want to back long term:** a reduced fee plus a small, vesting equity stake. We do well when they do.
- **Ground rules:** small minority stakes, no board seat by default, equity vests with delivery, we disclose the stake and give advice that doesn't favor us when that's right, everything in writing and reviewed by their lawyer.
- **Artists and labels pay regular fees.** Partnerships are for startups. Artist profit-share, if it ever comes up, needs its own decision and never touches masters, publishing or names.
- **Guardrails from history:** dot-com consultancies that leaned on equity were hit hardest when the market turned. Cap how much revenue comes from equity, and keep it in a separate vehicle once there are more than a handful of positions.

Research and sources: `docs/research/partnership-consulting.md`.

## Ownership and IP (non-negotiable)

- **Contributing to an open-source project never gives Everyone ownership of someone's work.** Open-source licenses, commercial licenses, equity and investment rights are separate things, agreed separately.
- **Keep entities separate** as soon as money is involved: the operating company (brand, community, consulting revenue), individual product entities (when one spins out), and a separate vehicle for any partnership equity. They can share the brand without sharing ownership or liabilities.
- **Keep a portfolio register from day one:** every product, contributors, license, ownership, status. It makes spin-outs and acquisitions clean later.
- Get a lawyer before the first spin-out or equity conversation. This doc is not legal advice.

## The long game: the Intelligence Layer

An artist opens Everyone and says _"show me every playlist I'm on"_, _"build me a dashboard of where my listeners are growing"_, or _"I wish my Spotify library had a better way of organizing music."_ The AI doesn't just answer; it makes the functionality happen, by configuring, combining or extending open-source tools.

Three layers:

1. **Product layer**: independent apps, APIs, tools and integrations.
2. **Intelligence layer** (internal name: _Everyone Intelligence Layer_): shared context, artist preferences, tool discovery, agent orchestration.
3. **Experience layer**: a conversational artist workspace where artists ask for what they want.

The decision to make **now**, long before the agent exists: **every product should expose its capabilities through a well-defined API or tool interface** (an MCP server is the obvious shape today). That's what turns a pile of apps into something an agent can reason about. The Music API Index is the same bet from the other side: it's the map of external capabilities the agent will use.

Guardrails for anything that changes software, permissions or artist data: explicit approval, scoped access, audit history, rollback.

## Revenue, in order

1. **Consulting** (now): AI & product consulting and product development, on regular fees. The revenue engine; funds everything else.
2. **Sponsorship** (Phase 01): events, hackathons, the API Index.
3. **Products** (Phase 02+): hosted versions, premium tiers, licensing.
4. **Partnerships** (over time): equity from startups that chose the partnership option, and from spin-outs. Upside, never the plan for paying the bills.

## What success looks like by end of 2027

- A regular event rhythm with artists and builders who keep coming back.
- 2–3 products at a real v1 with active artist users.
- Consulting revenue covering operating costs.
- A writing practice people actually read.
- People describe Everyone as _"where music software gets built with artists"_, not as George's side project.
