import { TZ } from "./schedule";

export function fmtDate(iso: string, locale: string, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-GB", { timeZone: TZ, ...opts }).format(new Date(iso));
}
export const fmtTime = (iso: string, locale: string) =>
  fmtDate(iso, locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }) + (locale === "de" ? " Uhr" : "");
export const fmtDay = (iso: string, locale: string) => fmtDate(iso, locale, { weekday: "long", day: "numeric", month: "long" });
export const fmtShort = (iso: string, locale: string) => ({
  wd: fmtDate(iso, locale, { weekday: "short" }).replace(".", ""),
  d: fmtDate(iso, locale, { day: "numeric" }),
  m: fmtDate(iso, locale, { month: "short" }).replace(".", ""),
});
