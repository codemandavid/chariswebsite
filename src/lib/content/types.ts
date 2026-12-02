export type L10n = { en: string; de: string };
export type L10nList = { en: string[]; de: string[] };

/** 0 = Sunday … 6 = Saturday */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type Gathering = {
  key: string;
  name: L10n;
  short: L10n;
  weekday: Weekday;
  /** Which occurrences of the weekday in a month (1–5). Empty = every week. */
  weeksOfMonth: number[];
  time: string; // "HH:mm", Europe/Berlin
  durationMinutes: number;
  isMain?: boolean;
};

export type SiteSettings = {
  name: string;
  motto: L10n;
  tagline: L10n;
  address: {
    street: string;
    floor: L10n;
    venue: string;
    postalCode: string;
    city: string;
    district: string;
  };
  geo: { lat: number; lng: number };
  email: string;
  instagram: string; // handle without @
  languagesNote: L10n;
  openToAllNote: L10n;
  noGatheringNote: L10n;
  rhythm: Gathering[];
  seo: { title: L10n; description: L10n };
  heroImage?: string | null;
};

export type TitledText = { title: L10n; body: L10n };

export type FAQ = { q: L10n; a: L10n };

export type HomeContent = {
  whoWeAre: TitledText;
  story: TitledText;
  beliefs: { title: L10n; intro: L10n; items: { title: L10n; text: L10n }[] };
  anchors: { title: L10n; items: { title: L10n; text: L10n }[] };
  audience: {
    title: L10n;
    body: L10n;
    groups: { title: L10n; text: L10n }[];
  };
  vision: { title: L10n; intro: L10n; items: { title: L10n; text: L10n }[] };
  questions: TitledText;
  power: TitledText;
  firstVisit: TitledText;
  faqs: FAQ[];
};

export type Ministry = {
  slug: string;
  gatheringKey: string;
  name: L10n;
  summary: L10n;
  body: L10n;
  anchors: number[]; // 1-based indexes into home.anchors.items
  image?: string | null;
};

export type SpecialEvent = {
  slug: string;
  title: L10n;
  start: string; // ISO datetime with offset
  end?: string | null;
  location?: string | null;
  description: L10n;
  image?: string | null;
  featured?: boolean;
};

export type Occurrence = {
  id: string;
  kind: "rhythm" | "special";
  gatheringKey?: string;
  slug?: string;
  title: L10n;
  short?: L10n;
  start: string; // ISO with offset
  end: string;
  location: string;
  description?: L10n;
  image?: string | null;
  featured?: boolean;
  isMain?: boolean;
};
