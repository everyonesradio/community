# Research: a kit of open-source music tools

_December 2026. Question: what should Everyone build so artists, labels and music lovers can pick up a tool the way people pick up tools on Jellykit, but open source and set up for each case?_

## Summary

The point of Jellykit isn't that it has 547 tools. It's **one front door, one small job per tool, nothing to sign up for, and every tool leads you to the next.** Everyone can take that shape further: free fan apps bring music lovers in, artist tools get set up for each client, and **the FanSync license is the one identity that connects them all.** Every app stamps it. A fan who logs a show in Stubs, makes a Mixtape and checks in at a Tour Guide show is the same fan an artist sees in FanSync.

Direction:

1. **Grow FanSync** into the place an artist keeps their fans: release pages, private listens and an Inner Circle membership, all stamping the license. Scoped in [fan-sync#111](https://github.com/everyonesradio/fan-sync/issues/111).
2. **Start Tour Guide**: show prep, day sheets, guest list, merch table and settlement, in one shared place per tour.
3. **Build fun apps for music lovers**, the way Algorhythm and Playlist Archives work: Stubs, Mixtape, Rabbit Hole, Needle Drop, Crate Map.

No AI-generated audio, anywhere.

## Jellykit, beyond the tool count

[Jellykit](https://jellykit.site/) is one developer's site of 547 small browser tools (images, PDFs, data, text, media, business) with 3M+ users, paid for by sponsors. What's worth taking isn't the catalog:

- **"Drop anything. We'll figure out what it is."** You bring what you have and the kit finds the tool. For Everyone, an artist brings their moment (a release, a tour, a fanbase) and gets the kit for it.
- **Tools are the distribution.** People come for one small job and find the rest, and each tool page is written to be found in search. For Everyone, fan apps are how music lovers find the community, and artist tools are how clients find consulting.
- **Trust through restraint:** "Nothing leaves your device." "No uploads · No account · No cloud AI." For artists handling unreleased music, contracts and fan data, that promise matters even more.
- **One place, shared memory.** Favorites and recent files follow you across tools. For Everyone, the license follows a fan across every app.
- **Built from requests:** "Describe the task, and I'll see if it can run in the browser." For Everyone, the community suggests apps and hackathons build them.
- **It already looks like a computer full of apps.** So does Everyone OS. The apps should open right there.

Where it stops short, and where Everyone can go further: nothing is about music, it's breadth over depth, and the code isn't open.

## The market, briefly

- **Tidal banned 100% AI-generated tracks** from Dec 9, 2026: 27M songs (6.3% of its catalog). 43% of recent uploads were fully AI and 96% of those had no streams. It also took down 65,000 impersonations. Bandcamp banned AI music in January. [The Guardian](https://www.theguardian.com/music/2026/nov/25/tidal-streaming-service-bans-ai-generated-music)
- **Funding goes to** AI music generation, catalog financing, fan memberships, ticketing and analytics. [Failory](https://www.failory.com/startups/music), [YC](https://www.ycombinator.com/companies/industry/Music)
- **Belong** (a16z speedrun) builds memberships artists own, tied to how fans already spend money: "Every number except the one that matters: who." That's FanSync's idea with venture money behind it. [a16z speedrun](https://speedrun.a16z.com/companies/belong)
- **[untitled]** (a16z Series A) is a mobile workspace where musicians organize and privately share music, with stats on who engaged. a16z's case: music tools are "clunky and expensive desktop tools … made in the early 2000s." [a16z](https://a16z.com/announcement/investing-in-untitled/)
- **Gap:** almost nothing is built for the day-to-day of artists, managers and venues, and nothing is open source or set up per client.

## 1. FanSync grows

FanSync today gives a fan a license: a photo, a signature and an anthem from the artist's catalog, on a 3D card. The license becomes a passport.

| Feature                           | What it does                                                                                                    | Issue                                                         |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Artist workspaces & fan ownership | Many artists per deploy, fans owned by the artist, CSV export, consent, stamps                                  | [#107](https://github.com/everyonesradio/fan-sync/issues/107) |
| Release pages & pre-save          | A page for each release on the artist's domain; "notify me", then pre-save; release-day email; a stamp          | [#108](https://github.com/everyonesradio/fan-sync/issues/108) |
| Inner Circle membership           | Tiers earned from stamps, presale codes, member drops, an optional paid tier through the artist's own Stripe    | [#109](https://github.com/everyonesradio/fan-sync/issues/109) |
| Private listens                   | Unreleased music for press, curators and Inner Circle fans: links for each person, streaming only, a listen log | [#110](https://github.com/everyonesradio/fan-sync/issues/110) |

## 2. Tour Guide

Everything a tour needs in one place:

- **Show prep:** one shared page per show, filled in with the venue.
- **Day sheets:** on every phone, offline included.
- **Guest list,** with check-in at the door.
- **Merch table:** stock counts and an offline point of sale.
- **Settlement:** the money at the end of the night.

Check-ins and merch buyers become FanSync fans, and each one adds a stamp to the fan's license. Offline first, because venues have bad signal.

## 3. Five apps for music lovers

Each one is free and small, and works without an account. Each also links to a license if the fan has one. Each one can be set up for an artist or label, so the same app that delights fans is a demo for consulting.

| App             | The fun part                                                                                                                                                                                              | Connects to                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **Stubs**       | Log every show you've been to and get a wall of ticket stubs, with setlists, stats and the first time you saw each artist. A band can run its own version: "every show we've played, with who was there." | setlist.fm; Tour Guide check-ins add stubs automatically; stamps on the license |
| **Mixtape**     | Make a mixtape for someone: pick the songs, write the J-card by hand, record a short spoken intro. It plays on whatever service they use. Labels can run one around a release.                            | Playlist Archives; release pages                                                |
| **Rabbit Hole** | Start from any song and follow where it leads: samples, covers, who played on it, the studio, the producer's other records. A map you keep clicking through.                                              | MusicBrainz, Discogs; Algorhythm (credits for your records)                     |
| **Needle Drop** | A daily game: a few seconds of a song, guess it in as few tries as you can. Any artist or label can run one for their own catalog, which works well before a release or a tour.                           | Deezer 30-second previews; stamps for streaks                                   |
| **Crate Map**   | A community map of independent record stores and listening bars, plus what people found there. Log a find and it lands in your Algorhythm collection.                                                     | Algorhythm; Everyone events                                                     |

## Not pursuing

- Generating or altering audio with AI.
- Metadata checking, statement reconciliation, provenance and sync libraries. They're useful, but they aren't exciting enough to lead with. They could come back later as features.

## Open questions

- Which fan app goes first? Stubs connects most directly to FanSync and Tour Guide. Needle Drop is the fastest to build and the easiest to share.
- Spotify's extended-quota rules affect pre-save. Check what Apple Music and Deezer allow before committing to release pages.
- Should the license be the sign-in for every app (one account), or only something you can link (each app stays account-free)?
