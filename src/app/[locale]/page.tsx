import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatAddress, getHome, getMinistries, getSettings, getSpecialEvents } from "@/lib/content";
import { upcoming } from "@/lib/schedule";
import { eventsJsonLd } from "@/lib/jsonld";
import { fmtDay, fmtTime } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import { DisplayHeading, Eyebrow, splitHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Roof, Steps } from "@/components/Steps";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { rhythmLabel } from "@/components/rhythm-label";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const s = await getSettings();
  return pageMetadata({ locale, pathname: "/", title: s.seo.title[locale], description: s.seo.description[locale], absoluteTitle: true });
}

const ANCHOR_ICONS = [
  // disciples – footsteps / path
  <path key="a" d="M12 3v18M5 10l7-7 7 7" />,
  // faith & knowledge – open book
  <path key="b" d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z" />,
  // supernatural – flame
  <path key="c" d="M12 22c4 0 7-3 7-7 0-5-4-7-5-11-1 3-3 4-4 6-1-1-1-2-1-3-2 2-3 5-3 8 0 4 3 7 6 7z" />,
  // community of love – heart
  <path key="d" d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z" />,
];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [s, home, ministries, events, t, tc, tcm] = await Promise.all([
    getSettings(),
    getHome(),
    getMinistries(),
    getSpecialEvents(),
    getTranslations("home"),
    getTranslations("cta"),
    getTranslations("common"),
  ]);
  const next = upcoming(s, events, { days: 35, limit: 6 });
  const nextOne = next[0];
  const addr = formatAddress(s, locale);
  const L = (x: { en: string; de: string }) => x[locale];

  const [anchorsA, anchorsB] = splitHeading(L(home.anchors.title));
  const [visionA, visionB] = splitHeading(L(home.vision.title));
  const [audA, audB] = splitHeading(L(home.audience.title));
  const [beliefA, beliefB] = splitHeading(L(home.beliefs.title));

  return (
    <>
      <JsonLd data={eventsJsonLd(next, s, locale)} />

      {/* ───────────── HERO ───────────── */}
      <section className="fire-bg grain relative isolate flex min-h-[100svh] items-center overflow-hidden text-white">
        {s.heroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`${s.heroImage}?w=2000&auto=format`} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-35 mix-blend-luminosity" />
        ) : null}
        <div className="container-x relative z-10 pt-28 pb-36 text-center">
          <div className="animate-fade-up">
            <Eyebrow tone="light">{t("eyebrow")}</Eyebrow>
          </div>
          <Roof className="mx-auto mt-8 w-40 animate-fade-up text-amber/90 [animation-delay:60ms] sm:w-56" />
          <h1 className="display mt-2 animate-fade-up text-[clamp(3.6rem,13vw,10rem)] [animation-delay:120ms]">
            <span className="sr-only">Charis Haus Berlin – </span>
            <span className="block">Transforming</span>
            <span className="accent block">Grace</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl animate-fade-up text-lg text-white/85 [animation-delay:200ms] sm:text-xl">{L(s.tagline)}</p>
          <div className="mt-9 flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:280ms]">
            <Link href="/contact" className="btn-light uppercase tracking-[0.14em]">{tc("planVisit")}</Link>
            <Link href="/events" className="btn-outline-light uppercase tracking-[0.14em]">{tc("ourRhythm")}</Link>
          </div>
        </div>

        {nextOne ? (
          <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-night/40 backdrop-blur-md">
            <div className="container-x flex flex-col items-center justify-between gap-2 py-4 text-sm sm:flex-row">
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <span className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">
                  <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-amber opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-amber" /></span>
                  {tcm("nextGathering")}
                </span>
                <span className="font-semibold text-white">{L(nextOne.title)}</span>
                <span className="text-white/70">{fmtDay(nextOne.start, locale)} · {fmtTime(nextOne.start, locale)}</span>
              </p>
              <p className="text-white/60">{addr.oneLine} · {tcm("languages")}</p>
            </div>
          </div>
        ) : null}
      </section>

      {/* ───────────── WHO WE ARE / STORY ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{L(home.whoWeAre.title)}</Eyebrow>
            <DisplayHeading first={locale === "de" ? "Menschen," : "A people"} accent={locale === "de" ? "hungrig nach Gott" : "hungry for God"} className="mt-5 text-night" />
            <Steps className="mt-8 w-36 text-flame/70" />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={100}>
            <p className="text-2xl leading-snug font-light text-night sm:text-3xl">{L(home.whoWeAre.body)}</p>
            <div className="mt-10 border-l-2 border-flame pl-6">
              <h3 className="text-[11px] font-semibold tracking-[0.22em] text-flame uppercase">{L(home.story.title)}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">{L(home.story.body)}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── BELIEFS ───────────── */}
      <section className="bg-sand py-24 sm:py-28">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <Reveal>
              <Eyebrow>{t("beliefsEyebrow")}</Eyebrow>
              <DisplayHeading first={beliefA} accent={beliefB} className="mt-5 text-night" />
            </Reveal>
            <Reveal delay={100}>
              <p className="text-lg leading-relaxed whitespace-pre-line text-muted lg:max-w-lg lg:justify-self-end">{L(home.beliefs.intro)}</p>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {home.beliefs.items.map((b, i) => (
              <Reveal as="li" key={i} delay={i * 80} className="group rounded-2xl bg-white p-7 shadow-sm ring-1 ring-night/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-night/5">
                <span className="display text-5xl text-flame/20 transition-colors group-hover:text-flame">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold text-night">{L(b.title)}</h3>
                <p className="mt-2 leading-relaxed text-muted">{L(b.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── FOUR ANCHORS ───────────── */}
      <section className="relative overflow-hidden bg-night py-24 text-white sm:py-32">
        <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-flame/20 blur-3xl" />
        <div className="container-x relative">
          <Reveal className="max-w-2xl">
            <Eyebrow tone="light">{t("anchorsEyebrow")}</Eyebrow>
            <DisplayHeading first={anchorsA} accent={anchorsB} className="mt-5" />
          </Reveal>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2">
            {home.anchors.items.map((a, i) => (
              <Reveal as="li" key={i} delay={i * 80} className="group relative bg-night p-8 transition-colors hover:bg-night-2 sm:p-10">
                <div className="flex items-start justify-between">
                  <span className="display text-7xl text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.25)] transition-all group-hover:[-webkit-text-stroke-color:var(--color-amber)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-amber" aria-hidden>
                    {ANCHOR_ICONS[i % 4]}
                  </svg>
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{L(a.title)}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/70">{L(a.text)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── WHO WE'RE FOR ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Eyebrow>{t("audienceEyebrow")}</Eyebrow>
              <DisplayHeading first={audA} accent={audB} className="mt-5 text-night" />
            </Reveal>
            <Reveal className="lg:col-span-7 lg:pt-14" delay={100}>
              <p className="text-xl leading-relaxed text-muted">{L(home.audience.body)}</p>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {home.audience.groups.map((g, i) => (
              <Reveal as="li" key={i} delay={i * 100} className={`fire-bg grain relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-3xl p-8 text-white ${i === 1 ? "md:translate-y-8" : ""}`}>
                <span className="display absolute top-6 right-7 text-6xl text-white/15">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display relative z-10 text-4xl">{L(g.title)}</h3>
                <p className="relative z-10 mt-3 text-white/80">{L(g.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── VISION: ONE YEAR ───────────── */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{t("visionEyebrow")}</Eyebrow>
            <DisplayHeading first={visionA} accent={visionB} className="mt-5 text-night" />
            <p className="mt-6 text-lg text-muted">{L(home.vision.intro)}</p>
          </Reveal>
          <ol className="relative lg:col-span-7">
            {home.vision.items.map((v, i) => (
              <Reveal as="li" key={i} delay={i * 120} className="relative flex gap-6 pb-10 last:pb-0" >
                <div className="flex flex-col items-center">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-flame to-amber text-lg font-bold text-white shadow-lg shadow-flame/30">{i + 1}</span>
                  {i < home.vision.items.length - 1 ? <span className="mt-2 w-px flex-1 bg-gradient-to-b from-flame/40 to-transparent" /> : null}
                </div>
                <div className="pt-1.5">
                  <h3 className="text-xl font-semibold text-night">{L(v.title)}</h3>
                  <p className="mt-1.5 text-lg leading-relaxed text-muted">{L(v.text)}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── QUESTIONS + POWER ───────────── */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-3xl bg-night p-10 text-white sm:p-14">
            <span aria-hidden className="display pointer-events-none absolute -right-4 -bottom-16 text-[16rem] leading-none text-white/5">?</span>
            <span className="display text-4xl text-amber">01</span>
            <h2 className="display mt-3 text-5xl sm:text-6xl">{L(home.questions.title)}</h2>
            <p className="relative mt-5 max-w-md text-lg leading-relaxed text-white/75">{L(home.questions.body)}</p>
            <Link href="/contact" className="btn-outline-light relative mt-8 uppercase tracking-[0.14em]">{tc("contactUs")}</Link>
          </Reveal>
          <Reveal delay={120} className="fire-bg grain relative isolate overflow-hidden rounded-3xl p-10 text-white sm:p-14">
            <span className="display relative z-10 text-4xl text-gold">02</span>
            <h2 className="display relative z-10 mt-3 text-5xl sm:text-6xl">{L(home.power.title)}</h2>
            <p className="relative z-10 mt-5 max-w-md text-lg leading-relaxed text-white/85">{L(home.power.body)}</p>
            <Link href="/events" className="btn-light relative z-10 mt-8 uppercase tracking-[0.14em]">{tc("ourMeetings")}</Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────── RHYTHM ───────────── */}
      <section className="bg-night py-24 text-white sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <Eyebrow tone="light">{t("rhythmEyebrow")}</Eyebrow>
              <DisplayHeading first={locale === "de" ? "Unser" : "Our monthly"} accent={locale === "de" ? "Monatsrhythmus" : "rhythm"} className="mt-5" />
            </Reveal>
            <Reveal delay={80}>
              <Link href="/events" className="btn-fire uppercase tracking-[0.14em]">{tc("allEvents")}</Link>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...s.rhythm]
              .sort((a, b) => (a.isMain ? 1 : 0) - (b.isMain ? 1 : 0) || (a.weeksOfMonth[0] ?? 0) - (b.weeksOfMonth[0] ?? 0))
              .map((g, i) => {
                const m = ministries.find((x) => x.gatheringKey === g.key);
                return (
                  <Reveal as="li" key={g.key} delay={i * 80} className={`flex flex-col rounded-2xl p-7 ${g.isMain ? "fire-bg grain relative isolate overflow-hidden" : "border border-white/10 bg-white/[0.03]"}`}>
                    <span className="display relative z-10 text-3xl text-white/25">{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative z-10 mt-3 text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{rhythmLabel(g, locale, tcm)}</span>
                    <h3 className="display relative z-10 mt-3 text-3xl hyphens-auto [overflow-wrap:anywhere]">{L(g.name)}</h3>
                    <p className="relative z-10 mt-3 flex-1 text-white/70">{L(g.short)}</p>
                    {m ? (
                      <Link href={{ pathname: "/ministries", hash: m.slug }} className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-amber">
                        {tc("learnMore")} <span aria-hidden>→</span>
                      </Link>
                    ) : null}
                  </Reveal>
                );
              })}
          </ul>
          <p className="mt-8 text-sm text-white/55">{L(s.noGatheringNote)} {L(s.openToAllNote)}</p>
        </div>
      </section>

      {/* ───────────── FIRST VISIT ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>{t("visitEyebrow")}</Eyebrow>
            <DisplayHeading first={L(home.firstVisit.title)} accent={t("comeAsYouAre")} className="mt-5 text-night" />
            <p className="mt-6 max-w-lg text-lg leading-relaxed whitespace-pre-line text-muted">{L(home.firstVisit.body)}</p>
            <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">{L(s.languagesNote)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-fire uppercase tracking-[0.14em]">{tc("planVisit")}</Link>
              <a href={`https://www.instagram.com/${s.instagram}/`} target="_blank" rel="noopener" className="btn-outline-dark uppercase tracking-[0.14em]">@{s.instagram}</a>
            </div>
          </Reveal>
          <Reveal delay={120} className="relative">
            <div className="rounded-3xl bg-night p-8 text-white shadow-2xl shadow-night/20 sm:p-10">
              <Roof className="w-28 text-amber" />
              <dl className="mt-6 space-y-6">
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{tcm("where")}</dt>
                  <dd className="mt-1.5 text-lg leading-snug">{addr.line1}<br />{addr.line2}<br /><span className="text-white/60">{addr.line3}</span></dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">{tcm("when")}</dt>
                  <dd className="mt-1.5 space-y-1">
                    {s.rhythm.filter((g) => g.isMain).map((g) => (
                      <p key={g.key} className="text-lg">{L(g.name)} · <span className="text-white/70">{rhythmLabel(g, locale, tcm)}</span></p>
                    ))}
                  </dd>
                </div>
              </dl>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${s.address.street}, ${s.address.postalCode} ${s.address.city}`)}`}
                target="_blank"
                rel="noopener"
                className="btn-light mt-8 uppercase tracking-[0.14em]"
              >
                {tc("getDirections")}
              </a>
            </div>
            <Steps className="absolute -right-2 -bottom-10 w-40 text-flame/60" />
          </Reveal>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="bg-[#1b2333] py-24 text-white sm:py-32">
        <div className="container-x">
          <Reveal>
            <Eyebrow tone="light">{t("faqEyebrow")}</Eyebrow>
            <h2 className="display mt-5 text-[clamp(2.4rem,6vw,4.6rem)]">{t("faqTitle")}</h2>
          </Reveal>
          <div className="mt-12">
            <Faq items={home.faqs} locale={locale} />
          </div>
        </div>
      </section>

      {/* ───────────── CTA BAND ───────────── */}
      <section className="fire-bg grain relative isolate overflow-hidden py-20 text-white">
        <div className="container-x relative z-10 grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="display text-[clamp(2.2rem,5vw,4rem)]">{tcm("welcome")}</h2>
            <p className="mt-3 max-w-xl text-lg text-white/85">{L(s.openToAllNote)}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-light uppercase tracking-[0.14em]">{tc("planVisit")}</Link>
            <Link href="/ministries" className="btn-outline-light uppercase tracking-[0.14em]">{tc("seeMinistries")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
