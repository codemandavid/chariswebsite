import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Occurrence } from "@/lib/content/types";
import { fmtShort, fmtTime } from "@/lib/format";

export function icsHref(o: Occurrence, locale: Locale) {
  const q = new URLSearchParams({
    title: `${o.title[locale]} – Charis Haus`,
    start: o.start,
    end: o.end,
    location: o.location,
    description: o.short?.[locale] || o.description?.[locale] || "",
  });
  return `/api/ics?${q.toString()}`;
}

export async function EventRow({ o, locale }: { o: Occurrence; locale: Locale }) {
  const t = await getTranslations("events");
  const tc = await getTranslations("cta");
  const d = fmtShort(o.start, locale);
  const title = o.title[locale];
  return (
    <li className="group relative grid grid-cols-[4.5rem_1fr] items-center gap-4 rounded-2xl border border-night/10 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-night/5 sm:grid-cols-[5.5rem_1fr_auto] sm:gap-6 sm:p-5">
      <div className={`flex flex-col items-center justify-center rounded-xl py-3 text-center ${o.isMain || o.kind === "special" ? "fire-bg text-white" : "bg-sand text-night"}`}>
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase opacity-80">{d.wd}</span>
        <span className="display text-4xl leading-none">{d.d}</span>
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase opacity-80">{d.m}</span>
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          {o.isMain ? <span className="rounded-full bg-flame/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.15em] text-flame uppercase">{t("main")}</span> : null}
          {o.kind === "special" ? <span className="rounded-full bg-amber/15 px-2 py-0.5 text-[10px] font-semibold tracking-[0.15em] text-[#9a5a00] uppercase">{t("special")}</span> : null}
        </div>
        <h3 className="mt-1 text-lg font-semibold text-night sm:text-xl">
          {o.kind === "special" && o.slug ? (
            <Link href={{ pathname: "/events/[slug]", params: { slug: o.slug } }} className="after:absolute after:inset-0">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="mt-0.5 text-sm text-muted">
          {fmtTime(o.start, locale)} · {o.location}
        </p>
        {o.short ? <p className="mt-1 hidden text-sm text-muted sm:block">{o.short[locale]}</p> : null}
      </div>
      <a
        href={icsHref(o, locale)}
        className="relative z-10 col-span-2 inline-flex items-center gap-2 justify-self-start rounded-full border border-night/15 px-4 py-2 text-xs font-semibold text-night transition-colors hover:border-night hover:bg-night hover:text-white sm:col-span-1 sm:justify-self-end"
        rel="nofollow"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18M12 14v4M10 16h4" />
        </svg>
        {tc("addToCalendar")}
      </a>
    </li>
  );
}
