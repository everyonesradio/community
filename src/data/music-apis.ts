/**
 * The Music API Index. Add an API by opening a PR against this file
 * (or an issue: see the "Submit an API" link on /music-apis).
 */
export const apiCategories = [
  "Streaming",
  "Live & Touring",
  "AI & Audio",
  "Analytics",
  "Distribution",
  "Metadata",
  "Lyrics",
  "Commerce",
] as const;

export type ApiCategory = (typeof apiCategories)[number];

export interface MusicApi {
  name: string;
  description: string;
  categories: ApiCategory[];
  url: string;
  /** Free tier or open access available to indie developers */
  open?: boolean;
}

export const musicApis: MusicApi[] = [
  {
    name: "Spotify",
    description:
      "Catalog, playlists, playback and listener libraries from the largest streaming service.",
    categories: ["Streaming"],
    url: "https://developer.spotify.com/",
    open: true,
  },
  {
    name: "Apple Music",
    description:
      "The Apple Music catalog plus a listener's personal iCloud Music Library.",
    categories: ["Streaming"],
    url: "https://developer.apple.com/documentation/applemusicapi/",
  },
  {
    name: "TIDAL",
    description: "TIDAL's high-fidelity catalog and exclusive content.",
    categories: ["Streaming"],
    url: "https://developer.tidal.com/",
    open: true,
  },
  {
    name: "SoundCloud",
    description:
      "Tracks, playlists and users from SoundCloud's creator community.",
    categories: ["Streaming"],
    url: "https://developers.soundcloud.com/docs/api/guide",
  },
  {
    name: "Deezer",
    description: "Streaming catalog with recommendations and social features.",
    categories: ["Streaming"],
    url: "https://developers.deezer.com/",
    open: true,
  },
  {
    name: "Audiomack",
    description: "Streaming and data for independent and emerging artists.",
    categories: ["Streaming"],
    url: "https://audiomack.com/data-api/docs",
  },
  {
    name: "Mixcloud",
    description: "DJ mixes, radio shows and long-form audio.",
    categories: ["Streaming"],
    url: "https://www.mixcloud.com/developers/",
    open: true,
  },
  {
    name: "Pandora",
    description: "Personalized internet radio stations.",
    categories: ["Streaming"],
    url: "https://developer.pandora.com/docs/key-concepts/apis/",
  },
  {
    name: "Jamendo",
    description:
      "Free, Creative Commons-licensed music from independent artists.",
    categories: ["Streaming"],
    url: "https://developer.jamendo.com/v3.0",
    open: true,
  },
  {
    name: "Bandcamp",
    description:
      "Sales and catalog data for artists and labels selling directly to fans.",
    categories: ["Commerce", "Streaming"],
    url: "https://bandcamp.com/developer",
  },
  {
    name: "Songkick",
    description: "Concerts, tours and live music discovery.",
    categories: ["Live & Touring"],
    url: "https://www.songkick.com/developer",
  },
  {
    name: "Bandsintown",
    description: "Tour dates and event discovery for fans near a show.",
    categories: ["Live & Touring"],
    url: "https://app.swaggerhub.com/apis/Bandsintown/PublicAPI/3.0.0",
  },
  {
    name: "DICE",
    description: "Ticketing for live events and concerts.",
    categories: ["Live & Touring", "Commerce"],
    url: "https://partners-endpoint.dice.fm/graphql/docs/index.html#introduction",
  },
  {
    name: "Ticketmaster",
    description:
      "Events, venues and ticketing for concerts and live entertainment.",
    categories: ["Live & Touring", "Commerce"],
    url: "https://developer.ticketmaster.com/products-and-docs/apis/getting-started/",
    open: true,
  },
  {
    name: "setlist.fm",
    description: "Crowd-sourced setlists from shows around the world.",
    categories: ["Live & Touring", "Metadata"],
    url: "https://api.setlist.fm/docs/1.0/index.html",
    open: true,
  },
  {
    name: "ElevenLabs",
    description:
      "Text to speech, voice cloning, sound effects and music generation.",
    categories: ["AI & Audio"],
    url: "https://elevenlabs.io/docs/overview",
    open: true,
  },
  {
    name: "Suno",
    description:
      "Generate songs, covers and mashups over REST, plus an MCP endpoint for AI assistants.",
    categories: ["AI & Audio"],
    url: "https://platform.suno.com/",
  },
  {
    name: "AudioShake",
    description: "AI stem separation for remixing, sync and immersive audio.",
    categories: ["AI & Audio"],
    url: "https://developer.audioshake.ai/",
  },
  {
    name: "Musiio",
    description: "AI audio tagging and search for large catalogs.",
    categories: ["AI & Audio", "Metadata"],
    url: "https://docs.musiio.com/tag/",
  },
  {
    name: "Cyanite",
    description: "AI tagging, similarity search and music discovery.",
    categories: ["AI & Audio", "Metadata"],
    url: "https://api-docs.cyanite.ai/",
  },
  {
    name: "ShazamKit",
    description: "Audio recognition: identify songs from a sample.",
    categories: ["AI & Audio"],
    url: "https://developer.apple.com/shazamkit/",
  },
  {
    name: "AI Mastering",
    description: "Automated mastering for musicians and producers.",
    categories: ["AI & Audio"],
    url: "https://aimastering.com/api_docs/",
  },
  {
    name: "AudD",
    description: "Music recognition from files and live streams.",
    categories: ["AI & Audio"],
    url: "https://docs.audd.io/",
  },
  {
    name: "AcoustID",
    description: "Open audio fingerprinting tied to MusicBrainz.",
    categories: ["AI & Audio", "Metadata"],
    url: "https://acoustid.org/webservice",
    open: true,
  },
  {
    name: "Freesound",
    description: "A huge open library of sounds and samples.",
    categories: ["AI & Audio"],
    url: "https://freesound.org/docs/api/",
    open: true,
  },
  {
    name: "Chartmetric",
    description: "Artist and track performance across platforms.",
    categories: ["Analytics"],
    url: "https://chartmetric.com/features/developer-api",
  },
  {
    name: "Luminate",
    description: "Industry-standard consumption and sales data.",
    categories: ["Analytics"],
    url: "https://app.swaggerhub.com/apis/LUMINATE-DATA/MusicConnect-API/2.2.0",
  },
  {
    name: "Songstats",
    description: "Cross-platform stats for artists, tracks and labels.",
    categories: ["Analytics"],
    url: "https://docs.songstats.com/",
  },
  {
    name: "Last.fm",
    description: "Scrobbles, listening history and recommendations.",
    categories: ["Analytics", "Metadata"],
    url: "https://www.last.fm/api",
    open: true,
  },
  {
    name: "Revelator",
    description: "Distribution, rights and royalty analytics for labels.",
    categories: ["Distribution", "Analytics"],
    url: "https://www.revelator.com/product/revelator-api",
  },
  {
    name: "LabelGrid",
    description: "Distribution and catalog management for independent labels.",
    categories: ["Distribution"],
    url: "https://developers.labelgrid.com/",
  },
  {
    name: "MusicBrainz",
    description:
      "The open music encyclopedia: artists, releases, recordings and IDs.",
    categories: ["Metadata"],
    url: "https://musicbrainz.org/doc/MusicBrainz_API",
    open: true,
  },
  {
    name: "Discogs",
    description:
      "The collector's database and marketplace for physical releases.",
    categories: ["Metadata", "Commerce"],
    url: "https://www.discogs.com/developers/",
    open: true,
  },
  {
    name: "Genius",
    description: "Lyrics, annotations and the stories behind songs.",
    categories: ["Lyrics", "Metadata"],
    url: "https://docs.genius.com/",
    open: true,
  },
  {
    name: "Musixmatch",
    description: "Lyrics and time-synced lyrics for apps and platforms.",
    categories: ["Lyrics"],
    url: "https://developer.musixmatch.com/",
  },
];
