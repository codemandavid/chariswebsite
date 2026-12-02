import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getSettings, getSpecialEvents } from "@/lib/content";
import { specialOccurrences, upcoming } from "@/lib/schedule";
import { eventsJsonLd } from "@/lib/jsonld";
import { fmtDate, fmtDay, fmtTime } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import { DisplayHeading, Eyebrow, PageHero } from "@/components/ui";
import { EventRow } from "@/components/EventCard";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { rhythmLabel } from "@/components/rhythm-label";

export async function generateMetadata({ params }: PageProps<"/[locale]/events">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "events" });
  return pageMetadata({
    locale,
    pathname: "/events",
    title: locale === "de" ? "Gottesdienste & Veranstaltungen in Berlin" : "Church services & events in Berlin",
    description: t("intro"),
  });
}

export default async function EventsPage({ params }: PageProps<"/[locale]/events">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [s, events, t, tc] = await Promise.all([getSettings(), getSpecialEvents(), getTranslations("events"), getTranslations("common")]);
  const list = upcoming(s, events, { days: 62 });
  const featured = specialOccurrences(events, s).slice(0, 3);
  const L = (x: { en: string; de: string }) => x[locale];

  // Group by month
  const groups = new Map<string, typeof list>();
  for (const o of list) {
    const key = fmtDate(o.start, locale, { month: "long", year: "numeric" });
    groups.set(key, [...(groups.get(key) ?? []), o]);
  }

  return (
    <>
      <JsonLd data={eventsJsonLd(list.slice(0, 12), s, locale)} />
      <PageHero eyebrow={t("eyebrow")} title={locale === "de" ? "Komm" : "Gather"} accent={locale === "de" ? "vorbei" : "with us"} intro={t("intro")} />

      {/* Rhythm */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <Eyebrow>{tc("openToAll")}</Eyebrow>
            <DisplayHeading first={t("rhythm")} className="mt-5 text-night" size="md" />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.rhythm.map((g, i) => (
              <Reveal as="li" key={g.key} delay={i * 70} className={`rounded-2xl p-6 ${g.isMain ? "fire-bg grain relative isolate overflow-hidden text-white" : "bg-white ring-1 ring-night/10"}`}>
                <p className={`relative z-10 text-[11px] font-semibold tracking-[0.2em] uppercase ${g.isMain ? "text-amber" : "text-flame"}`}>{rhythmLabel(g, locale, tc)}</p>
                <h3 className="display relative z-10 mt-3 text-3xl hyphens-auto [overflow-wrap:anywhere]">{L(g.name)}</h3>
                <p className={`relative z-10 mt-2 text-sm ${g.isMain ? "text-white/80" : "text-muted"}`}>{L(g.short)}</p>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">{L(s.noGatheringNote)} {L(s.languagesNote)}</p>
        </div>
      </section>

      {/* Featured special events */}
      {featured.length ? (
        <section className="bg-night py-20 text-white sm:py-24">
          <div className="container-x">
            <Eyebrow tone="light">{t("featured")}</Eyebrow>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {featured.map((o) => (
                <li key={o.id} className="group relative overflow-hidden rounded-3xl bg-night-2 ring-1 ring-white/10">
                  <div className="fire-bg relative aspect-[4/3] overflow-hidden">
                    {o.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`${o.image}?w=900&h=675&fit=crop&auto=format`} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <span className="display absolute inset-0 grid place-items-center p-6 text-center text-5xl text-white/90">{L(o.title)}</span>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{fmtDay(o.start, locale)} · {fmtTime(o.start, locale)}</p>
                    <h3 className="mt-2 text-xl font-semibold">
                      <Link href={{ pathname: "/events/[slug]", params: { slug: o.slug! } }} className="after:absolute after:inset-0">{L(o.title)}</Link>
                    </h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Upcoming list */}
      <section className="bg-sand py-20 sm:py-28">
        <div className="container-x max-w-4xl">
          <DisplayHeading first={t("upcoming")} className="text-night" size="md" />
          {list.length === 0 ? <p className="mt-8 text-muted">{t("none")}</p> : null}
          {[...groups.entries()].map(([month, items]) => (
            <div key={month} className="mt-12">
              <h3 className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-flame uppercase">{month}</h3>
              <ul className="space-y-3">
                {items.map((o) => (
                  <EventRow key={o.id} o={o} locale={locale} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
