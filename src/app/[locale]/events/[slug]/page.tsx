import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getSettings, getSpecialEvents } from "@/lib/content";
import { specialOccurrences } from "@/lib/schedule";
import { eventsJsonLd } from "@/lib/jsonld";
import { fmtDay, fmtTime } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { icsHref } from "@/components/EventCard";

async function find(slug: string) {
  const [s, events] = await Promise.all([getSettings(), getSpecialEvents()]);
  const e = events.find((x) => x.slug === slug);
  if (!e) return null;
  // Include past events so old links still resolve
  const [o] = specialOccurrences([e], s, new Date(0));
  return { s, e, o };
}

export async function generateMetadata({ params }: PageProps<"/[locale]/events/[slug]">): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const found = await find(slug);
  if (!found) return {};
  const { o } = found;
  return pageMetadata({
    locale,
    pathname: "/events/[slug]",
    params: { slug },
    title: o.title[locale],
    description: (o.description?.[locale] || `${fmtDay(o.start, locale)} · ${fmtTime(o.start, locale)} · Charis Haus Berlin`).slice(0, 160),
    image: o.image ? `${o.image}?w=1200&h=630&fit=crop&auto=format` : null,
  });
}

export default async function EventPage({ params }: PageProps<"/[locale]/events/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const found = await find(slug);
  if (!found) notFound();
  const { s, o } = found;
  const t = await getTranslations("events");
  const tc = await getTranslations("cta");
  const tcm = await getTranslations("common");

  return (
    <>
      <JsonLd data={eventsJsonLd([o], s, locale)} />
      <PageHero eyebrow={`${fmtDay(o.start, locale)} · ${fmtTime(o.start, locale)}`} title={o.title[locale]} />
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {o.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`${o.image}?w=1400&auto=format`} alt={o.title[locale]} className="mb-10 w-full rounded-3xl" />
            ) : null}
            <div className="space-y-4 text-lg leading-relaxed whitespace-pre-line text-night/85">{o.description?.[locale]}</div>
            <Link href="/events" className="btn-outline-dark mt-10 uppercase tracking-[0.14em]">← {t("back")}</Link>
          </div>
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl bg-night p-8 text-white">
              <dl className="space-y-5">
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{tcm("when")}</dt>
                  <dd className="mt-1 text-lg">{fmtDay(o.start, locale)}<br />{fmtTime(o.start, locale)} – {fmtTime(o.end, locale)}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{tcm("where")}</dt>
                  <dd className="mt-1 text-lg">{o.location}</dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={icsHref(o, locale)} rel="nofollow" className="btn-light">{tc("addToCalendar")}</a>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.location)}`} target="_blank" rel="noopener" className="btn-outline-light">{tc("getDirections")}</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
