import "@fontsource-variable/outfit";
import "@fontsource/anton";
import "../globals.css";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { getSettings } from "@/lib/content";
import { churchJsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { AnalyticsBeacon } from "@/components/AnalyticsBeacon";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  themeColor: "#0a1628",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const l = (hasLocale(routing.locales, locale) ? locale : "en") as Locale;
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: s.seo.title[l], template: `%s | Charis Haus Berlin` },
    description: s.seo.description[l],
    applicationName: "Charis Haus Berlin",
    keywords:
      l === "de"
        ? ["Kirche Berlin", "christliche Gemeinde Berlin", "Gemeinde Berlin Mitte", "Gottesdienst Berlin", "freikirche Berlin", "junge Kirche Berlin", "englischsprachige Kirche Berlin", "Charis Haus"]
        : ["church Berlin", "christian community Berlin", "church Berlin Mitte", "English speaking church Berlin", "young adults church Berlin", "Sunday service Berlin", "Charis Haus"],
    icons: { icon: [{ url: "/favicon.ico" }, { url: "/brand/icon.svg", type: "image/svg+xml" }], apple: "/brand/apple-icon.png" },
    manifest: "/manifest.webmanifest",
    formatDetection: { telephone: false },
    other: { "geo.region": "DE-BE", "geo.placename": "Berlin", "geo.position": `${s.geo.lat};${s.geo.lng}`, ICBM: `${s.geo.lat}, ${s.geo.lng}` },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const settings = await getSettings();
  const t = await getTranslations("nav");

  return (
    <html lang={locale} className="scroll-pt-24" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={churchJsonLd(settings, locale as Locale)} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a href="#main" className="sr-only z-[60] rounded-full bg-white px-4 py-2 text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {t("skip")}
        </a>
        <NextIntlClientProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer settings={settings} locale={locale as Locale} />
          <AnalyticsBeacon locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
