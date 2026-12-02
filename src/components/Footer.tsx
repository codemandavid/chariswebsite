import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatAddress, type SiteSettings } from "@/lib/content";
import { Logo } from "./Logo";
import { Steps } from "./Steps";
import { rhythmLabel } from "./rhythm-label";

export async function Footer({ settings, locale }: { settings: SiteSettings; locale: Locale }) {
  const t = await getTranslations("footer");
  const tn = await getTranslations("nav");
  const tc = await getTranslations("common");
  const addr = formatAddress(settings, locale);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-night text-white/80">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(50% 80% at 100% 100%, rgba(229,57,31,.35), transparent 70%), radial-gradient(40% 60% at 0% 100%, rgba(245,158,27,.18), transparent 70%)",
        }}
      />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Logo className="w-44 text-white" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">{settings.tagline[locale]}</p>
            <Steps className="mt-8 w-28 text-amber/70" />
          </div>

          <div className="md:col-span-3">
            <h2 className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">{t("gatherings")}</h2>
            <ul className="space-y-2.5 text-sm">
              {settings.rhythm.map((g) => (
                <li key={g.key}>
                  <span className="block font-medium text-white">{g.name[locale]}</span>
                  <span className="text-white/60">{rhythmLabel(g, locale, tc)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">{t("visit")}</h2>
            <address className="text-sm leading-relaxed not-italic">
              {addr.line1}
              <br />
              {addr.line2}
              <br />
              {addr.line3}
            </address>
            <p className="mt-3 text-sm text-white/60">{settings.languagesNote[locale]}</p>
          </div>

          <div className="md:col-span-3">
            <h2 className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">{t("connect")}</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/events" className="hover:text-white">{tn("events")}</Link></li>
              <li><Link href="/ministries" className="hover:text-white">{tn("ministries")}</Link></li>
              <li><Link href="/contact" className="hover:text-white">{tn("contact")}</Link></li>
              <li><a href={`mailto:${settings.email}`} className="break-all hover:text-white">{settings.email}</a></li>
              <li>
                <a href={`https://www.instagram.com/${settings.instagram}/`} target="_blank" rel="noopener" className="hover:text-white">
                  @{settings.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Charis Haus Berlin. {t("rights")}</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">{t("privacy")}</Link>
            <Link href="/imprint" className="hover:text-white">{t("imprint")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
