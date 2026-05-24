// Single source of truth for core business details
export interface SocialLink {
  name: string;
  href: string;
}

export interface BrandPalette {
  accent: string;
  onAccent: string;
  bg: string;
  ink: string;
  inkMuted: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "MURMUR",
  tagline: "An audio studio for the quiet half of the dial.",
  email: "studio@murmur.palmstreetweb.design",
  phone: "(503) 555-0157",
  address: "Studio 6, 1402 SE Division Street, Portland, OR 97202",
  url: "https://murmur.palmstreetweb.design",
  socials: [
    { name: "Apple Podcasts", href: "https://podcasts.apple.com/murmur" },
    { name: "Spotify", href: "https://open.spotify.com/show/murmur" },
    { name: "RSS", href: "/rss" },
  ],
  brand: {
    // Warm ink, electric green
    accent: "#A3F25C",
    onAccent: "#0D0D0B",
    bg: "#0D0D0B",
    ink: "#F2EEE3",
    inkMuted: "#8C8779",
  },
};
