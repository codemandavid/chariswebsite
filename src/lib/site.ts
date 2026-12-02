import type { Metadata } from "next";
import { routing, type AppPathname, type Locale } from "@/i18n/routing";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://charishaus.org").replace(/\/$/, "");

/** Localized path for a route template, e.g. ("/events", "de") → "/de/veranstaltungen" */
export function localizedPath(
  pathname: AppPathname,
  locale: Locale,
  params: Record<string, string> = {},
): string {
  const def = routing.pathnames[pathname];
  let p: string = typeof def === "string" ? def : def[locale];
  for (const [k, v] of Object.entries(params)) p = p.replace(`[${k}]`, encodeURIComponent(v));
  return `/${locale}${p === "/" ? "" : p}`;
}

export function pageMetadata(opts: {
  locale: Locale;
  pathname: AppPathname;
  params?: Record<string, string>;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  image?: string | null;
  noindex?: boolean;
}): Metadata {
  const { locale, pathname, params, title, description } = opts;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = SITE_URL + localizedPath(pathname, l, params);
  languages["x-default"] = SITE_URL + localizedPath(pathname, routing.defaultLocale, params);
  const og = opts.image || `${SITE_URL}/brand/og-${locale}.jpg`;
  return {
    title: opts.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: languages[locale], languages },
    openGraph: {
      type: "website",
      siteName: "Charis Haus Berlin",
      locale: locale === "de" ? "de_DE" : "en_GB",
      alternateLocale: locale === "de" ? ["en_GB"] : ["de_DE"],
      url: languages[locale],
      title,
      description,
      images: [{ url: og, width: 1200, height: 630, alt: "Charis Haus Berlin" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [og] },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
  };
}
