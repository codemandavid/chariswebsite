import type {
  Gathering,
  Occurrence,
  SiteSettings,
  SpecialEvent,
} from "./content/types";

export const TZ = "Europe/Berlin";

/** UTC offset of Europe/Berlin at the given instant, e.g. "+01:00". */
export function berlinOffset(at: Date): string {
  const part = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    timeZoneName: "longOffset",
  })
    .formatToParts(at)
    .find((p) => p.type === "timeZoneName")?.value;
  // "GMT+01:00" | "GMT+02:00" | "GMT"
  const m = part?.match(/GMT([+-]\d{2}:\d{2})/);
  return m ? m[1] : "+00:00";
}

/** Calendar date (y, m, d) "today" in Berlin. */
export function berlinToday(now = new Date()) {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(now)
    .split("-")
    .map(Number);
  return { y, m, d };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Build an ISO string for a Berlin wall-clock time, DST-correct. */
export function berlinISO(y: number, m: number, d: number, time: string): string {
  const [hh, mm] = time.split(":").map(Number);
  // Guess with noon UTC of that day to determine the offset (DST switches happen at night).
  const probe = new Date(Date.UTC(y, m - 1, d, 12));
  const off = berlinOffset(probe);
  return `${y}-${pad(m)}-${pad(d)}T${pad(hh)}:${pad(mm)}:00${off}`;
}

export function addMinutesISO(iso: string, minutes: number): string {
  const start = new Date(iso);
  const end = new Date(start.getTime() + minutes * 60_000);
  const { y, m, d } = berlinToday(end);
  const hm = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(end);
  return berlinISO(y, m, d, hm);
}

/** Does a gathering happen on the given calendar date? */
export function occursOn(g: Gathering, y: number, m: number, d: number): boolean {
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  if (weekday !== g.weekday) return false;
  if (!g.weeksOfMonth?.length) return true;
  const nth = Math.ceil(d / 7);
  return g.weeksOfMonth.includes(nth);
}

export function rhythmOccurrences(
  settings: SiteSettings,
  opts: { from?: Date; days?: number } = {},
): Occurrence[] {
  const from = opts.from ?? new Date();
  const days = opts.days ?? 60;
  const { y, m, d } = berlinToday(from);
  const location = `${settings.address.street}, ${settings.address.postalCode} ${settings.address.city}`;
  const out: Occurrence[] = [];
  for (let i = 0; i < days; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i));
    const [yy, mm, dd] = [day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate()];
    for (const g of settings.rhythm) {
      if (!occursOn(g, yy, mm, dd)) continue;
      const start = berlinISO(yy, mm, dd, g.time);
      const end = addMinutesISO(start, g.durationMinutes || 120);
      if (new Date(end) < from) continue;
      out.push({
        id: `${g.key}-${yy}-${pad(mm)}-${pad(dd)}`,
        kind: "rhythm",
        gatheringKey: g.key,
        title: g.name,
        short: g.short,
        start,
        end,
        location,
        isMain: g.isMain,
      });
    }
  }
  return out;
}

export function specialOccurrences(
  events: SpecialEvent[],
  settings: SiteSettings,
  from = new Date(),
): Occurrence[] {
  const fallbackLocation = `${settings.address.street}, ${settings.address.postalCode} ${settings.address.city}`;
  return events
    .map((e): Occurrence => {
      const end = e.end || addMinutesISO(e.start, 120);
      return {
        id: `event-${e.slug}`,
        kind: "special",
        slug: e.slug,
        title: e.title,
        start: e.start,
        end,
        location: e.location || fallbackLocation,
        description: e.description,
        image: e.image,
        featured: e.featured,
      };
    })
    .filter((o) => new Date(o.end) >= from);
}

export function upcoming(
  settings: SiteSettings,
  events: SpecialEvent[],
  opts: { from?: Date; days?: number; limit?: number } = {},
): Occurrence[] {
  const all = [
    ...specialOccurrences(events, settings, opts.from),
    ...rhythmOccurrences(settings, opts),
  ].sort((a, b) => +new Date(a.start) - +new Date(b.start));
  return opts.limit ? all.slice(0, opts.limit) : all;
}
