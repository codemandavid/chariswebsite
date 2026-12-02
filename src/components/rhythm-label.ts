import type { Gathering } from "@/lib/content/types";

type T = (key: string, values?: Record<string, string | number>) => string;

/** "Every Sunday · 13:00" / "1st Saturday · 10:00" / "Jeden 1. Samstag · 10:00 Uhr" */
export function rhythmLabel(g: Gathering, locale: "en" | "de", t: T): string {
  const time = locale === "de" ? `${g.time} Uhr` : g.time;
  const day = t("weekday", { day: g.weekday });
  if (!g.weeksOfMonth?.length) {
    return locale === "de" ? `Jeden ${day} | ${time}` : `Every ${day} | ${time}`;
  }
  const nths = g.weeksOfMonth.map((n) => t("nth", { n })).join(locale === "de" ? " & " : " & ");
  return locale === "de"
    ? `Jeden ${nths} ${day} im Monat | ${time}`
    : `${nths} ${day} of the month | ${time}`;
}
