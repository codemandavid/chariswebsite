"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import type { AppPathname, Locale } from "@/i18n/routing";
import { Logo } from "./Logo";

const NAV: { href: Exclude<AppPathname, "/events/[slug]">; key: "home" | "events" | "ministries" | "contact" }[] = [
  { href: "/", key: "home" },
  { href: "/events", key: "events" },
  { href: "/ministries", key: "ministries" },
  { href: "/contact", key: "contact" },
];

function rememberLocale(l: Locale) {
  // Remember the explicit choice (functional cookie, no consent needed)
  document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
}

export function LangSwitch({ tone = "light" }: { tone?: "light" | "dark" }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const t = useTranslations("nav");

  function switchTo(next: Locale) {
    if (next === locale) return;
    rememberLocale(next);
    router.replace(
      // @ts-expect-error -- pathname + params always match the current route
      { pathname, params },
      { locale: next, scroll: false },
    );
  }

  const base =
    tone === "light"
      ? "border-white/30 text-white/70"
      : "border-night/20 text-night/60";
  return (
    <div role="group" aria-label={t("language")} className={`flex rounded-full border p-0.5 text-[11px] font-semibold tracking-[0.15em] ${base}`}>
      {(["de", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          onClick={() => switchTo(l)}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            l === locale
              ? tone === "light"
                ? "bg-white text-night"
                : "bg-night text-white"
              : "hover:text-current hover:opacity-100"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const tc = useTranslations("cta");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-night/90 py-2 shadow-lg shadow-black/10 backdrop-blur-md" : "py-4"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-4 text-white">
          <Link href="/" className="shrink-0" aria-label="Charis Haus Berlin – Home">
            <Logo variant="full" className={`h-auto transition-all duration-300 ${scrolled ? "w-28" : "w-32 sm:w-36"}`} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.key}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3 py-2 text-[13px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                    active ? "text-amber" : "text-white/85 hover:text-white"
                  }`}
                >
                  {t(n.key)}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <LangSwitch />
            <Link href="/contact" className="btn-fire hidden !px-5 !py-2.5 text-xs uppercase tracking-[0.14em] md:inline-flex">
              {tc("planVisit")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-full border border-white/30 lg:hidden"
              aria-label={t("menu")}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-hidden>
                <rect width="18" height="2" rx="1" />
                <rect y="5" width="12" height="2" rx="1" />
                <rect y="10" width="18" height="2" rx="1" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t("menu")}
        hidden={!open}
        className="fire-bg grain fixed inset-0 z-50 overflow-y-auto text-white"
      >
        <div className="container-x relative z-10 flex min-h-full flex-col py-5">
          <div className="flex items-center justify-between">
            <Logo variant="full" className="w-32" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-10 place-items-center rounded-full border border-white/30"
              aria-label={t("close")}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M1 1l12 12M13 1L1 13" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-14 flex flex-col gap-1">
            {NAV.map((n, i) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.key}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`display text-6xl transition-colors sm:text-7xl ${active ? "accent" : "hover:text-amber"}`}
                  style={{ animation: open ? `fade-up .5s ${i * 60}ms both cubic-bezier(.2,.7,.2,1)` : undefined }}
                >
                  {t(n.key)}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto flex flex-wrap items-center gap-4 pt-12">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-fire uppercase tracking-[0.14em]">
              {tc("planVisit")}
            </Link>
            <LangSwitch />
          </div>
        </div>
      </div>
    </>
  );
}
