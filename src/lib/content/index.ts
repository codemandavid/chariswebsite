import "server-only";
import { cache } from "react";
import { createClient, type SanityClient } from "@sanity/client";
import { seedEvents, seedHome, seedMinistries, seedSettings } from "./seed";
import type {
  HomeContent,
  Ministry,
  SiteSettings,
  SpecialEvent,
} from "./types";

export * from "./types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

let client: SanityClient | null = null;
function sanity(): SanityClient | null {
  if (!projectId) return null;
  client ??= createClient({
    projectId,
    dataset,
    apiVersion: "2025-01-01",
    useCdn: true,
    perspective: "published",
  });
  return client;
}

async function fetchOr<T>(query: string, fallback: T): Promise<T> {
  const c = sanity();
  if (!c) return fallback;
  try {
    const res = await c.fetch<T | null>(query);
    return res ?? fallback;
  } catch (err) {
    console.error("[content] Sanity fetch failed, using seed content", err);
    return fallback;
  }
}

/** Merge a (possibly partial) CMS document over the seed so missing fields never break a page. */
function merge<T extends object>(seed: T, doc: Partial<T> | null | undefined): T {
  if (!doc) return seed;
  const out: Record<string, unknown> = { ...(seed as Record<string, unknown>) };
  for (const [k, v] of Object.entries(doc)) {
    if (v === null || v === undefined) continue;
    const s = (seed as Record<string, unknown>)[k];
    out[k] =
      s && typeof s === "object" && !Array.isArray(s) && typeof v === "object" && !Array.isArray(v)
        ? merge(s as object, v as object)
        : v;
  }
  return out as T;
}

export const getSettings = cache(async (): Promise<SiteSettings> => {
  const doc = await fetchOr<Partial<SiteSettings> | null>(
    `*[_id == "siteSettings"][0]{
      name, motto, tagline, address, geo, email, instagram,
      languagesNote, openToAllNote, noGatheringNote, seo,
      "rhythm": rhythm[]{ key, name, short, weekday, "weeksOfMonth": coalesce(weeksOfMonth, []), time, durationMinutes, isMain },
      "heroImage": heroImage.asset->url
    }`,
    null,
  );
  const merged = merge(seedSettings, doc);
  if (!merged.rhythm?.length) merged.rhythm = seedSettings.rhythm;
  return merged;
});

export const getHome = cache(async (): Promise<HomeContent> => {
  const doc = await fetchOr<Partial<HomeContent> | null>(
    `*[_id == "homePage"][0]{ whoWeAre, story, beliefs, anchors, audience, vision, questions, power, firstVisit, faqs }`,
    null,
  );
  return merge(seedHome, doc);
});

export const getMinistries = cache(async (): Promise<Ministry[]> => {
  const docs = await fetchOr<Ministry[]>(
    `*[_type == "ministry"] | order(order asc){
      "slug": slug.current, gatheringKey, name, summary, body,
      "anchors": coalesce(anchors, []), "image": image.asset->url
    }`,
    [],
  );
  return docs.length ? docs : seedMinistries;
});

export const getSpecialEvents = cache(async (): Promise<SpecialEvent[]> => {
  const docs = await fetchOr<SpecialEvent[]>(
    `*[_type == "event" && defined(start)] | order(start asc){
      "slug": slug.current, title, start, end, location, description,
      "image": image.asset->url, featured
    }`,
    seedEvents,
  );
  return docs.filter((d) => d.slug && d.title && d.start);
});

export function formatAddress(s: SiteSettings, locale: "en" | "de") {
  const a = s.address;
  return {
    line1: `${a.street}, ${a.floor[locale]}`,
    line2: a.venue,
    line3: `${a.postalCode} ${a.city}-${a.district}`,
    oneLine: `${a.street}, ${a.postalCode} ${a.city}`,
  };
}
