import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getHome, getMinistries, getSettings, getSpecialEvents } from "@/lib/content";
import { upcoming } from "@/lib/schedule";
import { fmtDay, fmtTime } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import { Eyebrow, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Steps } from "@/components/Steps";
import { rhythmLabel } from "@/components/rhythm-label";

export async function generateMetadata({ params }: PageProps<"/[locale]/ministries">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "ministries" });
  return pageMetadata({
    locale,
    pathname: "/ministries",
    title: locale === "de" ? "Dienste – Gebetsschule, Outreach & Leiterschaft" : "Ministries – Prayer, Outreach & Leadership",
    description: t("intro"),
  });
}

export default async function MinistriesPage({ params }: PageProps<"/[locale]/ministries">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [s, home, ministries, events, t, tc, tcm] = await Promise.all([
    getSettings(),
    getHome(),
    getMinistries(),
    getSpecialEvents(),
    getTranslations("ministries"),
    getTranslations("cta"),
    getTranslations("common"),
  ]);
  const occ = upcoming(s, events, { days: 62 });
  const L = (x: { en: string; de: string }) => x[locale];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={locale === "de" ? "Hier ist Platz" : "There's a place"} accent={locale === "de" ? "für dich" : "for you"} intro={t("intro")} />

      <section className="py-16 sm:py-24">
        <div className="container-x space-y-6">
          {ministries.map((m, i) => {
            const g = s.rhythm.find((x) => x.key === m.gatheringKey);
            const next = occ.find((o) => o.gatheringKey === m.gatheringKey);
            const dark = i % 2 === 0;
            return (
              <Reveal
                as="article"
                key={m.slug}
                id={m.slug}
                className={`grid scroll-mt-28 overflow-hidden rounded-3xl lg:grid-cols-12 ${dark ? "bg-night text-white" : "bg-white ring-1 ring-night/10"}`}
              >
                <div className={`fire-bg grain relative isolate flex min-h-64 flex-col justify-between overflow-hidden p-8 text-white sm:p-10 lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                  {m.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`${m.image}?w=1000&auto=format`} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-40 mix-blend-luminosity" />
                  ) : null}
                  <span className="display relative z-10 text-8xl text-white/20">{String(i + 1).padStart(2, "0")}</span>
                  <div className="relative z-10">
                    {g ? <p className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{rhythmLabel(g, locale, tcm)}</p> : null}
                    <h2 className={`display mt-3 hyphens-auto [overflow-wrap:anywhere] ${L(m.name).length > 14 ? "text-4xl sm:text-5xl" : "text-5xl sm:text-6xl"}`}>{L(m.name)}</h2>
                  </div>
                </div>
                <div className="flex flex-col p-8 sm:p-12 lg:col-span-7">
                  <p className={`text-xl font-medium ${dark ? "text-white" : "text-night"}`}>{L(m.summary)}</p>
                  <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{L(m.body)}</p>

                  {m.anchors.length ? (
                    <div className="mt-8">
                      <p className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${dark ? "text-amber" : "text-flame"}`}>{t("anchors")}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {m.anchors.map((a) => {
                          const anchor = home.anchors.items[a - 1];
                          return anchor ? (
                            <li key={a} className={`rounded-full px-3 py-1 text-sm ${dark ? "bg-white/10 text-white/85" : "bg-sand text-night"}`}>
                              {L(anchor.title)}
                            </li>
                          ) : null;
                        })}
                      </ul>
                    </div>
                  ) : null}

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-10">
                    {next ? (
                      <p className={`text-sm ${dark ? "text-white/70" : "text-muted"}`}>
                        <span className={`font-semibold ${dark ? "text-white" : "text-night"}`}>{tcm("nextGathering")}:</span> {fmtDay(next.start, locale)} · {fmtTime(next.start, locale)}
                      </p>
                    ) : null}
                    <Link href="/events" className={`${dark ? "btn-outline-light" : "btn-outline-dark"} ml-auto !py-2 text-xs uppercase tracking-[0.14em]`}>
                      {tc("allEvents")}
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-sand py-20 sm:py-24">
        <div className="container-x grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <Eyebrow>{home.anchors.title[locale]}</Eyebrow>
            <ol className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {home.anchors.items.map((a, i) => (
                <li key={i} className="flex gap-3 text-lg text-night">
                  <span className="display text-flame">{String(i + 1).padStart(2, "0")}</span>
                  {L(a.title)}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col items-start gap-4">
            <Steps className="w-32 text-flame/60" />
            <Link href="/contact" className="btn-fire uppercase tracking-[0.14em]">{tc("contactUs")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
