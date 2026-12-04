# Research: a kit of open-source music tools

_December 2026. Question: what should Everyone build so artists, labels and music lovers can pick up a tool the way people pick up tools on Jellykit, but open source and set up for each case?_

## Summary

The point of Jellykit isn't that it has 547 tools. It's **one front door, one small job per tool, nothing to sign up for, and every tool leads you to the next.** Everyone can take that shape further: **a set of small, standalone open-source products.** Free fan apps bring music lovers in. Artist tools get set up for each client. Each product does one job well and makes sense on its own.

Direction:

1. **Grow FanSync** into the place an artist keeps their fans: release pages, stubs, private listens and an Inner Circle membership. Scoped in [fan-sync#111](https://github.com/everyonesradio/fan-sync/issues/111).
2. **Start Tour Guide**: show prep, day sheets, guest list, merch table and settlement, in one shared place per tour.
3. **Grow Algorhythm** for crate diggers: Rabbit Hole and Crate Map.
4. **Build one game for music lovers**: 3D instruments in the browser. Make a song, send it, and let people flip it.

No AI-generated audio, anywhere.

## Jellykit, beyond the tool count

[Jellykit](https://jellykit.site/) is one developer's site of 547 small browser tools (images, PDFs, data, text, media, business) with 3M+ users, paid for by sponsors. What's worth taking isn't the catalog:

- **"Drop anything. We'll figure out what it is."** You bring what you have and the kit finds the tool. For Everyone, an artist brings their moment (a release, a tour, a fanbase) and gets the kit for it.
- **Tools are the distribution.** People come for one small job and find the rest, and each tool page is written to be found in search. For Everyone, fan apps are how music lovers find the community, and artist tools are how clients find consulting.
- **Trust through restraint:** "Nothing leaves your device." "No uploads · No account · No cloud AI." For artists handling unreleased music, contracts and fan data, that promise matters even more.
- **One place.** Every tool lives under one roof. For Everyone, that roof is Everyone OS. Each product still stands on its own.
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

FanSync is its own product. Today it gives a fan a license: a photo, a signature and an anthem from the artist's catalog, on a 3D card. These features grow it into the place an artist keeps their fans.

| Feature                           | What it does                                                                                                                     | Issue                                                         |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Artist workspaces & fan ownership | Many artists per deploy, fans owned by the artist, CSV export, consent, fan history                                              | [#107](https://github.com/everyonesradio/fan-sync/issues/107) |
| Release pages & pre-save          | A page for each release on the artist's domain; "notify me", then pre-save; release-day email                                    | [#108](https://github.com/everyonesradio/fan-sync/issues/108) |
| Inner Circle membership           | Tiers earned from what a fan does in FanSync, presale codes, member drops, an optional paid tier through the artist's own Stripe | [#109](https://github.com/everyonesradio/fan-sync/issues/109) |
| Private listens                   | Unreleased music for press, curators and Inner Circle fans: links for each person, streaming only, a listen log                  | [#110](https://github.com/everyonesradio/fan-sync/issues/110) |
| Stubs                             | Fans claim the shows they went to and get a ticket stub on their license; the artist sees who was in the room                    | [#112](https://github.com/everyonesradio/fan-sync/issues/112) |

## 2. Tour Guide

Everything a tour needs in one place:

- **Show prep:** one shared page per show, filled in with the venue.
- **Day sheets:** on every phone, offline included.
- **Guest list,** with check-in at the door.
- **Merch table:** stock counts and an offline point of sale.
- **Settlement:** the money at the end of the night.

It stands on its own. Offline first, because venues have bad signal.

## 3. Algorhythm grows

Algorhythm already turns a scan into streaming links and a find in the public Library. Two features make it a place to dig, not just look up:

| Feature         | What it does                                                                                                                      | Issue                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| **Rabbit Hole** | Follow any record through its credits, studio, samples and the people on it. Every name leads to more records. A trail is a link. | [#64](https://github.com/everyonesradio/algorhythm/issues/64) |
| **Crate Map**   | Optionally tag a find with the store it came from. Store pages and a map of independent record stores, built from real finds.     | [#65](https://github.com/everyonesradio/algorhythm/issues/65) |

Crate Map reverses the Library's "no city field" decision, so it needs a yes first.

## 4. A game: make a song in the browser and send it

Mixtape (make something for someone) and Needle Drop (a daily game) become one game, grown from the [Stem Beatpad](https://foil-zinnia-4e5.notion.site/Stem-Beatpad-6d13f98ecf8546a8b500aaffc9afffbd): **3D instruments you play in the browser. Make a song from them and send it to someone.** Anyone can make music, no lessons and no software to learn.

1. **Play.** A room of 3D instruments: a pad, keys, a bass, a mic with vocal chops. Each one is played with taps or keys and sounds good from the first touch.
2. **Build the song.** Record a part on each instrument, then stack the parts into sections (intro, verse, hook) like blocks.
3. **Send it.** A song is shared as a link that plays it back in the same room. The link holds what was played, not an audio file, so it's light and anyone who opens it can **flip it**: keep your parts and add their own.
4. **Come back.** A daily song, revealed one instrument at a time: first just the drums, and every wrong guess brings in the next part (bass, keys, vocals). Guess it in fewer parts for a better score, then that song's kit opens on the instruments to play and flip.

**Sending.** A song goes out on a tape with a handwritten label. If it's a flip of an artist's song, whoever gets it hears your version first, then has to guess the original. Every artist's kit links to where to buy their music.

**Campaigns.** An artist or label turns its catalog into a kit: its own stems on the instruments, before a release or a tour. Fans make songs from it and send them around; the artist picks favorites and shares them. Each campaign states up front what the artist may do with fans' songs.

**Sounds come from people.** The default kits are recorded by artists in the Everyone community and paid for. Campaign kits use stems the artist supplies. Splitting a mix into stems is only done with the artist's approval. Nothing is generated.

The name is open. Working ideas: **Four Track** (a cassette you record four parts on: four parts revealed, four parts you play, a tape you send), **Soundcheck**, **Overdub**, **Bounce**, **Dub**.

## Later: connecting products

FanSync could connect to other music apps and APIs (ours and other people's) so an artist sees more of their fans in one place. That needs partners on the other side, so it's a Phase 04 item in `docs/roadmap.md`, not part of these plans. Until then, each product stands on its own.

## Not pursuing

- Generating or altering audio with AI.
- Metadata checking, statement reconciliation, provenance and sync libraries. They're useful, but they aren't exciting enough to lead with. They could come back later as features.

## Open questions

- Who supplies the game's first campaign kit? The Stem Beatpad's stems (THEFOODLORD & Dir. Tetsuo) are the obvious start, if they agree.
- What a campaign's terms say about fans' songs: credit, sharing, and whether the artist can release them.
- Spotify's extended-quota rules affect pre-save. Check what Apple Music and Deezer allow before committing to release pages.
