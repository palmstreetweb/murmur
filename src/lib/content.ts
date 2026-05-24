import { business } from "./business";

export interface NavLink {
  name: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface ShowItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  blurb: string;
  episodes: string;
  status: string;
  image: ImageRef;
  hue: string;
}

export interface EpisodeItem {
  number: string;
  title: string;
  show: string;
  duration: string;
  date: string;
  blurb: string;
  guest: string;
}

export interface Person {
  slug: string;
  name: string;
  role: string;
  cameo: string;
  bio: string[];
  on_air: string[];
  image: ImageRef;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterContent {
  copyright: string;
  links: NavLink[];
}

export interface SeoMetadata {
  title: string;
  description: string;
  ogImage: string;
}

export interface SiteContent {
  nav: {
    links: NavLink[];
    cta: NavLink;
  };
  hero: {
    kicker: string;
    words: string[];
    sub: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
  };
  manifesto: {
    kicker: string;
    headline: string;
    body: string[];
  };
  shows: {
    kicker: string;
    heading: string;
    items: ShowItem[];
  };
  ticker: string[];
  episodes: {
    kicker: string;
    heading: string;
    items: EpisodeItem[];
  };
  voices: {
    kicker: string;
    heading: string;
    people: Person[];
  };
  pitch: {
    kicker: string;
    heading: string;
    body: string;
    smallprint: string;
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  footer: FooterContent;
  metadata: SeoMetadata;
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Shows", href: "#shows" },
      { name: "Episodes", href: "#episodes" },
      { name: "Voices", href: "#voices" },
      { name: "FAQ", href: "#faq" },
    ],
    cta: { name: "Pitch a show", href: "#pitch" },
  },

  hero: {
    kicker: "Portland · Audio storytelling · Est. 2019",
    words: ["Listen", "closely.", "Loudly", "is", "for", "the", "wrong", "rooms."],
    sub: "Murmur is a four-person audio studio producing five long-form podcasts about the things people are usually too quiet to ask about. Three million downloads, zero ad reads.",
    primaryCta: { name: "Latest episode", href: "#episodes" },
    secondaryCta: { name: "Browse the shows", href: "#shows" },
  },

  manifesto: {
    kicker: "// What we make",
    headline: "Audio for the second half of the night.",
    body: [
      "Murmur was founded in 2019 in a converted Portland garage with a single SM7B and a working microphone preamp from 1967. We make audio for people who listen with the lights off — long-form, sound-rich, and almost always quieter than the rest of the dial.",
      "The studio runs five shows. Each is between sixteen and forty minutes per episode. None has an ad read. All are produced from scratch — scored, edited, mastered — by the four of us, on equipment that fits on a single wood table.",
      "If you've heard one of our shows, you already know our brief: sit close to the speaker, leave the lights low, and let the room do the rest.",
    ],
  },

  shows: {
    kicker: "// The catalogue",
    heading: "Five shows for the slow side of the dial.",
    items: [
      {
        slug: "the-quiet-room",
        number: "01",
        title: "The Quiet Room",
        subtitle: "A weekly conversation, at a whisper.",
        blurb: "Forty-minute interviews with people who are at their best below sixty decibels. New every Tuesday since 2019.",
        episodes: "212 eps",
        status: "● Live",
        image: { src: "/images/show-01.jpg", alt: "A close-up of a woman in headphones in warm light." },
        hue: "#A3F25C",
      },
      {
        slug: "after-the-set",
        number: "02",
        title: "After the Set",
        subtitle: "Long-form, with musicians, after the encore.",
        blurb: "A bi-weekly forty-five minute sit-down with a single musician, recorded in the venue after the load-out is done.",
        episodes: "96 eps",
        status: "● Live",
        image: { src: "/images/show-02.jpg", alt: "A close-up of a saxophone player in dark lighting." },
        hue: "#E8B96B",
      },
      {
        slug: "house-lights",
        number: "03",
        title: "House Lights",
        subtitle: "A short, monthly piece about the empty stage.",
        blurb: "Twelve minutes a month, scored from scratch, about a theatre or venue between the matinee and the evening show.",
        episodes: "62 eps",
        status: "● Live",
        image: { src: "/images/show-03.jpg", alt: "An empty stage with a single microphone in low light." },
        hue: "#7BB6F0",
      },
      {
        slug: "tape-loops",
        number: "04",
        title: "Tape Loops",
        subtitle: "A quarterly essay, on a single cassette.",
        blurb: "Four times a year, a forty-five minute essay built around a single C-90 cassette pulled from a Portland thrift shop.",
        episodes: "18 eps",
        status: "▲ Quarterly",
        image: { src: "/images/show-04.jpg", alt: "A vintage cassette tape held in a hand." },
        hue: "#F08FBE",
      },
      {
        slug: "low-frequency",
        number: "05",
        title: "Low Frequency",
        subtitle: "A daily, two-minute audio postcard.",
        blurb: "Two minutes, every weekday. A short field recording from somewhere in town, with a sentence of context. Nothing else.",
        episodes: "1,284 eps",
        status: "● Daily",
        image: { src: "/images/about.jpg", alt: "A cassette tape on a wooden surface." },
        hue: "#A3F25C",
      },
    ],
  },

  ticker: [
    "● NEW EPISODE TUESDAY",
    "● 3M+ DOWNLOADS",
    "● ZERO AD READS",
    "● BUILT IN A PORTLAND GARAGE",
    "● 1,284 DAILY POSTCARDS",
    "● 18 QUARTERLY ESSAYS",
    "● 5 SHOWS, ONE STUDIO",
  ],

  episodes: {
    kicker: "// Latest in the feed",
    heading: "Four episodes you can press play on right now.",
    items: [
      {
        number: "212",
        title: "How the architect started building only at night.",
        show: "The Quiet Room",
        duration: "42:11",
        date: "May 21",
        blurb: "An hour with the Portland architect who built every project for the last seven years between sundown and dawn. On daylight, fluorescent rooms, and the particular quality of two a.m.",
        guest: "with Yelena Kovac, architect",
      },
      {
        number: "095",
        title: "The set, the encore, the small room above the bar.",
        show: "After the Set",
        duration: "46:38",
        date: "May 14",
        blurb: "Recorded in the green room above Lola's, after a sold-out forty-minute set. On the long quiet that follows a loud room.",
        guest: "with Sade Imani, vocalist",
      },
      {
        number: "062",
        title: "What the Newmark looks like at four in the afternoon.",
        show: "House Lights",
        duration: "12:48",
        date: "May 07",
        blurb: "Twelve minutes in the empty Newmark Theatre between the matinee and the seven o'clock. Scored with a single Wurlitzer.",
        guest: "produced by Toussaint Idris",
      },
      {
        number: "018",
        title: "A C-90 of cassette letters between a mother and a daughter.",
        show: "Tape Loops",
        duration: "44:09",
        date: "Apr 30",
        blurb: "A C-90 found at a Multnomah Village thrift shop, dated 1986 to 1994, between a woman in Portland and her mother in Manila.",
        guest: "produced by Mira Adachi",
      },
    ],
  },

  voices: {
    kicker: "// The voices on the other side of the glass",
    heading: "Four people, five shows, one wood table.",
    people: [
      {
        slug: "ada-okonjo",
        name: "Ada Okonjo",
        role: "Founder · Host · The Quiet Room",
        cameo:
          "Founded Murmur in 2019. Hosts The Quiet Room every Tuesday. Spent ten years at the public radio station across town.",
        bio: [
          "Ada founded Murmur in 2019 after a decade at the public radio station across town, where the last gig was hosting the late-night arts show on Sunday evenings. The Quiet Room is the natural extension of that show, run on the studio's own terms.",
          "At Murmur, the work is hosting The Quiet Room, leading the studio's editorial direction, and being the first listener of every episode of every show before it ships. The wall of edits Ada keeps in the studio is famous in podcast-production circles, mostly because it is in actual chalk.",
          "Off the air, Ada runs a Sunday-morning radio reading group in a Northeast Portland café and is a long-time amateur cellist.",
        ],
        on_air: [
          "Shows: The Quiet Room, every Tuesday.",
          "Mic: A Shure SM7B, modded with a Cloudlifter.",
          "Listening to: Hiroshi Yoshimura, Music for Nine Post Cards.",
        ],
        image: { src: "/images/person-01.jpg", alt: "Portrait of Ada Okonjo in warm outdoor light." },
      },
      {
        slug: "noa-lindstrom",
        name: "Noa Lindstrom",
        role: "Host · After the Set",
        cameo:
          "Hosts After the Set. Spent fifteen years as a touring sound engineer. Carries the studio's portable rig in a single road case.",
        bio: [
          "Noa joined Murmur in 2020, after fifteen years on the road as a touring sound engineer for indie bands in the Pacific Northwest. The pitch for After the Set was straightforward: half the time, the most interesting conversation of the night happens after the lights go up.",
          "At Murmur, the work is After the Set — bi-weekly, recorded in the venue, mixed at home — and the studio's monthly live-tape series at the Hollywood Theatre.",
          "Off the air, Noa keeps a small bicycle-repair workshop in the studio's back room and bakes the sourdough for the studio's Friday afternoon meeting.",
        ],
        on_air: [
          "Shows: After the Set, every other Wednesday.",
          "Mic: A Sennheiser MD 421, on the road.",
          "Listening to: A bootleg of Bill Frisell at Trout Lake, 2003.",
        ],
        image: { src: "/images/person-02.jpg", alt: "Portrait of Noa Lindstrom in natural light near a window." },
      },
      {
        slug: "mira-adachi",
        name: "Mira Adachi",
        role: "Producer · Tape Loops · Low Frequency",
        cameo:
          "Produces Tape Loops and Low Frequency. Sources every cassette herself from Portland thrift shops.",
        bio: [
          "Mira joined Murmur in 2021 from a small documentary radio shop in Kyoto. The work brought a discipline to the studio that has shaped everything we make since — a particular respect for the original recording, an unwillingness to add a note of music that wasn't already in the room.",
          "At Murmur, the work is Tape Loops and Low Frequency. The cassettes for Tape Loops are sourced by Mira from a rotating cast of thrift shops, estate sales, and a single specific shop in Multnomah Village.",
          "Off the air, Mira teaches a once-a-month field-recording workshop at the Multnomah Arts Center and keeps a small vinyl-press club in the studio's basement.",
        ],
        on_air: [
          "Shows: Tape Loops (quarterly), Low Frequency (daily).",
          "Mic: A pair of Sennheiser MKH 8040s, in the field.",
          "Listening to: Suzanne Ciani, Buchla Concerts 1975.",
        ],
        image: { src: "/images/person-03.jpg", alt: "Portrait of Mira Adachi typing on a typewriter in soft natural light." },
      },
      {
        slug: "toussaint-idris",
        name: "Toussaint Idris",
        role: "Producer · House Lights · Mixing",
        cameo:
          "Produces House Lights and mixes every episode the studio ships. Plays the Wurlitzer in the back room.",
        bio: [
          "Toussaint joined Murmur in 2020 from a long career mixing for theatre companies in Seattle and Portland. The transition into long-form audio production has been a slow one — the theatre habit of scoring under dialogue is a hard one to shake, and shows up in every House Lights episode in the best way.",
          "At Murmur, the work is producing House Lights and mixing every episode of every show. Toussaint is the studio's quiet last word on the master bus.",
          "Off the air, Toussaint keeps a small composing practice and is the resident pianist at a Portland silent-film series at the Hollywood Theatre.",
        ],
        on_air: [
          "Shows: House Lights, monthly. Mix engineer, all shows.",
          "Instrument: A 1972 Wurlitzer 200A.",
          "Listening to: The score to In the Mood for Love, on repeat.",
        ],
        image: { src: "/images/person-04.jpg", alt: "Portrait of Toussaint Idris in headphones in a music studio." },
      },
    ],
  },

  pitch: {
    kicker: "// Pitch a show",
    heading: "Have something quiet to say?",
    body: "Murmur takes on one outside-produced show per year, between September and November. If you have a show you'd like us to consider producing or distributing, send us the brief — what the show is, why it has to be audio, and one twenty-second sample if you have it.",
    smallprint:
      "We respond to every pitch, in the order they arrive, usually within two to three weeks. No follow-ups required — if it's a fit, we'll write back.",
  },

  faq: {
    heading: "A few things people often ask.",
    items: [
      {
        question: "Where can I listen to the shows?",
        answer:
          "Every show ships to Apple Podcasts, Spotify, Pocket Casts, and Overcast on release morning. The RSS feed link in the footer is the canonical one — paste it into the app of your choice.",
      },
      {
        question: "Why no advertising?",
        answer:
          "Because every ad read is sixty seconds of air the show could have used. The studio is funded by listener-supported memberships and the occasional grant. It has been that way since the first episode.",
      },
      {
        question: "Do you offer transcripts?",
        answer:
          "Yes. Every episode of every show has a corrected transcript, posted within a week of the episode going live. We use them ourselves to find quotes — they're searchable on the site.",
      },
      {
        question: "Can I support the studio directly?",
        answer:
          "Yes — the studio runs a small membership program. Members get early access to episodes, the studio's quarterly print zine, and an annual cassette compilation.",
      },
      {
        question: "Can I use a clip in my own work?",
        answer:
          "Almost always — just write to the email above. We are very generous with educational use and very slow to allow commercial use. Either way, the answer comes back fast.",
      },
    ],
  },

  footer: {
    copyright: `© 2019–${new Date().getFullYear()} ${business.name} Audio. Listen closely.`,
    links: [
      { name: "Press", href: "#press" },
      { name: "Membership", href: "#membership" },
      { name: "Transcripts", href: "#transcripts" },
    ],
  },

  metadata: {
    title: `${business.name} — An audio studio for the quiet half of the dial`,
    description:
      "Murmur is a four-person audio studio in Portland producing five long-form podcasts. Three million downloads, zero ad reads. Listen closely.",
    ogImage: "/opengraph-image",
  },
};
