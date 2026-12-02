import type { MetadataRoute } from "next";
import { routing, type AppPathname } from "@/i18n/routing";
import { SITE_URL, localizedPath } from "@/lib/site";
import { getSpecialEvents } from "@/lib/content";

export const dynamic = "force-dynamic";

const PAGES: { path: AppPathname; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/events", priority: 0.9, freq: "weekly" },
  { path: "/ministries", priority: 0.8, freq: "monthly" },
  { path: "/contact", priority: 0.8, freq: "monthly" },
];

function entry(path: AppPathname, params: Record<string, string> | undefined, opts: Partial<MetadataRoute.Sitemap[number]>) {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = SITE_URL + localizedPath(path, l, params);
  languages["x-default"] = languages[routing.defaultLocale];
  return routing.locales.map((l) => ({
    url: languages[l],
    alternates: { languages },
    ...opts,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const events = await getSpecialEvents();
  return [
    ...PAGES.flatMap((p) => entry(p.path, undefined, { lastModified: now, changeFrequency: p.freq, priority: p.priority })),
    ...events
      .filter((e) => new Date(e.end || e.start) > new Date(Date.now() - 30 * 864e5))
      .flatMap((e) => entry("/events/[slug]", { slug: e.slug }, { changeFrequency: "weekly", priority: 0.6 })),
  ];
}
