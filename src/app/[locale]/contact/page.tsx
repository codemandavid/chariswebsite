import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { formatAddress, getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { Roof } from "@/components/Steps";
import { rhythmLabel } from "@/components/rhythm-label";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const s = await getSettings();
  return pageMetadata({
    locale,
    pathname: "/contact",
    title: locale === "de" ? "Kontakt & Anfahrt – Ziegelstraße 30, Berlin-Mitte" : "Contact & directions – Ziegelstraße 30, Berlin Mitte",
    description:
      locale === "de"
        ? `Besuche Charis Haus Berlin in der ${s.address.street}, ${s.address.postalCode} Berlin-Mitte (${s.address.venue}). Schreib uns an ${s.email}.`
        : `Visit Charis Haus Berlin at ${s.address.street}, ${s.address.postalCode} Berlin Mitte (${s.address.venue}). Email us at ${s.email}.`,
  });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [s, t, tc, tcm] = await Promise.all([getSettings(), getTranslations("contact"), getTranslations("cta"), getTranslations("common")]);
  const addr = formatAddress(s, locale);
  const { lat, lng } = s.geo;
  const d = 0.004;
  const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d * 1.6}%2C${lat - d}%2C${lng + d * 1.6}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lng}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${s.address.street}, ${s.address.postalCode} ${s.address.city}`)}`;

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={locale === "de" ? "Wir freuen uns" : "We'd love"} accent={locale === "de" ? "auf dich" : "to meet you"} intro={t("intro")} />

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          {/* Info card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-night p-8 text-white sm:p-10">
              <Roof className="w-24 text-amber" />
              <h2 className="display mt-5 text-4xl">{t("findUs")}</h2>
              <dl className="mt-8 space-y-6">
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{tcm("address")}</dt>
                  <dd className="mt-1.5 text-lg leading-snug">
                    <address className="not-italic">
                      {addr.line1}
                      <br />
                      {addr.line2}
                      <br />
                      <span className="text-white/60">{addr.line3}</span>
                    </address>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{tcm("when")}</dt>
                  <dd className="mt-1.5 space-y-1.5 text-white/85">
                    {s.rhythm.map((g) => (
                      <p key={g.key}>
                        <span className="font-medium text-white">{g.name[locale]}</span>
                        <br />
                        <span className="text-sm text-white/60">{rhythmLabel(g, locale, tcm)}</span>
                      </p>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{tcm("email")}</dt>
                  <dd className="mt-1.5 text-lg"><a href={`mailto:${s.email}`} className="break-all underline decoration-amber/50 underline-offset-4 hover:decoration-amber">{s.email}</a></dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{tcm("instagram")}</dt>
                  <dd className="mt-1.5 text-lg"><a href={`https://www.instagram.com/${s.instagram}/`} target="_blank" rel="noopener" className="underline decoration-amber/50 underline-offset-4 hover:decoration-amber">@{s.instagram}</a></dd>
                </div>
              </dl>
              <p className="mt-8 rounded-2xl bg-white/5 p-4 text-sm text-white/70">{s.languagesNote[locale]} {s.openToAllNote[locale]}</p>
              <a href={directions} target="_blank" rel="noopener" className="btn-fire mt-8 uppercase tracking-[0.14em]">{tc("getDirections")}</a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-sand p-8 sm:p-10">
              <h2 className="display text-4xl text-night">{t("formTitle")}</h2>
              <div className="mt-8">
                <ContactForm email={s.email} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl ring-1 ring-night/10">
            <iframe
              title={t("mapTitle")}
              src={osm}
              loading="lazy"
              className="block h-[420px] w-full grayscale-[30%]"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="mt-3 text-right text-xs text-muted">
            © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline">OpenStreetMap</a>
          </p>
        </div>
      </section>
    </>
  );
}
