import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "de"],
  defaultLocale: "en",
  localePrefix: "always",
  // Accept-Language + NEXT_LOCALE cookie
  localeDetection: true,
  pathnames: {
    "/": "/",
    "/events": { en: "/events", de: "/veranstaltungen" },
    "/events/[slug]": { en: "/events/[slug]", de: "/veranstaltungen/[slug]" },
    "/ministries": { en: "/ministries", de: "/dienste" },
    "/contact": { en: "/contact", de: "/kontakt" },
    "/privacy": { en: "/privacy", de: "/datenschutz" },
    "/imprint": { en: "/imprint", de: "/impressum" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
