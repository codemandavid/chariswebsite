import type { Occurrence, SiteSettings } from "./content/types";
import type { Locale } from "@/i18n/routing";
import { SITE_URL, localizedPath } from "./site";

const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function churchJsonLd(s: SiteSettings, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Church",
    "@id": `${SITE_URL}/#church`,
    name: s.name,
    alternateName: "Charis Haus",
    slogan: s.motto[locale],
    description: s.seo.description[locale],
    url: SITE_URL + localizedPath("/", locale),
    logo: `${SITE_URL}/brand/icon-512.png`,
    image: `${SITE_URL}/brand/og-${locale}.jpg`,
    email: s.email,
    knowsLanguage: ["en", "de"],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${s.address.street}, ${s.address.floor.de}`,
      postalCode: s.address.postalCode,
      addressLocality: s.address.city,
      addressRegion: "Berlin",
      addressCountry: "DE",
    },
    geo: { "@type": "GeoCoordinates", latitude: s.geo.lat, longitude: s.geo.lng },
    hasMap: `https://www.openstreetmap.org/?mlat=${s.geo.lat}&mlon=${s.geo.lng}#map=18/${s.geo.lat}/${s.geo.lng}`,
    areaServed: { "@type": "City", name: "Berlin" },
    sameAs: [`https://www.instagram.com/${s.instagram}/`],
    openingHoursSpecification: s.rhythm.map((g) => {
      const [h, m] = g.time.split(":").map(Number);
      const endMin = h * 60 + m + (g.durationMinutes || 120);
      const closes = `${String(Math.floor(endMin / 60) % 24).padStart(2, "0")}:${String(endMin % 60).padStart(2, "0")}`;
      return {
        "@type": "OpeningHoursSpecification",
        name: g.name[locale],
        dayOfWeek: `https://schema.org/${DAY[g.weekday]}`,
        opens: g.time,
        closes,
      };
    }),
  };
}

export function eventsJsonLd(list: Occurrence[], s: SiteSettings, locale: Locale) {
  return list.map((o) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${o.title[locale]} – Charis Haus Berlin`,
    description: (o.description?.[locale] || o.short?.[locale] || s.seo.description[locale]).slice(0, 300),
    startDate: o.start,
    endDate: o.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    inLanguage: ["en", "de"],
    image: o.image ? [o.image] : [`${SITE_URL}/brand/og-${locale}.jpg`],
    url:
      o.kind === "special" && o.slug
        ? SITE_URL + localizedPath("/events/[slug]", locale, { slug: o.slug })
        : SITE_URL + localizedPath("/events", locale),
    location: {
      "@type": "Place",
      name: `${s.name} – ${s.address.venue}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: s.address.street,
        postalCode: s.address.postalCode,
        addressLocality: s.address.city,
        addressCountry: "DE",
      },
    },
    organizer: { "@type": "Organization", "@id": `${SITE_URL}/#church`, name: s.name, url: SITE_URL },
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR", availability: "https://schema.org/InStock", url: SITE_URL + localizedPath("/events", locale) },
  }));
}

