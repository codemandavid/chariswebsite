import "server-only";
import type { D1 } from "./cf";

export type PageView = {
  ts: number;
  day: string;
  path: string;
  locale: string | null;
  referrer: string | null;
  device: string;
  country: string | null;
  visitor: string;
};

/** In-memory fallback for local dev without a D1 binding. */
const memory: PageView[] = [];
const memMessages: Record<string, unknown>[] = [];

export async function insertView(db: D1 | undefined, v: PageView) {
  if (!db) {
    memory.push(v);
    if (memory.length > 50_000) memory.shift();
    return;
  }
  await db
    .prepare("INSERT INTO pageviews (ts, day, path, locale, referrer, device, country, visitor) VALUES (?,?,?,?,?,?,?,?)")
    .bind(v.ts, v.day, v.path, v.locale, v.referrer, v.device, v.country, v.visitor)
    .run();
  // Retention: ~13 months. Run occasionally.
  if (Math.random() < 0.01) {
    const cutoff = Date.now() - 400 * 864e5;
    await db.prepare("DELETE FROM pageviews WHERE ts < ?").bind(cutoff).run();
  }
}

type Row = { k: string; views: number; visitors: number };

export async function report(db: D1 | undefined, days: number) {
  const since = new Date(Date.now() - (days - 1) * 864e5).toISOString().slice(0, 10);
  if (!db) return memReport(since);
  const q = (col: string, limit = 10) =>
    db
      .prepare(
        `SELECT ${col} AS k, COUNT(*) AS views, COUNT(DISTINCT visitor) AS visitors FROM pageviews WHERE day >= ? GROUP BY k ORDER BY views DESC LIMIT ${limit}`,
      )
      .bind(since)
      .all<Row>();
  const [totals, perDay, pages, referrers, locales, devices, countries] = await Promise.all([
    db.prepare("SELECT COUNT(*) AS views, COUNT(DISTINCT visitor || day) AS visitors FROM pageviews WHERE day >= ?").bind(since).first<{ views: number; visitors: number }>(),
    db.prepare("SELECT day AS k, COUNT(*) AS views, COUNT(DISTINCT visitor) AS visitors FROM pageviews WHERE day >= ? GROUP BY day ORDER BY day").bind(since).all<Row>(),
    q("path", 15),
    q("COALESCE(referrer, '(direct)')", 15),
    q("COALESCE(locale, '?')", 5),
    q("device", 5),
    q("COALESCE(country, '?')", 10),
  ]);
  return {
    since,
    days,
    totals: totals ?? { views: 0, visitors: 0 },
    perDay: fillDays(since, days, perDay.results),
    pages: pages.results,
    referrers: referrers.results,
    locales: locales.results,
    devices: devices.results,
    countries: countries.results,
  };
}

function fillDays(since: string, days: number, rows: Row[]) {
  const map = new Map(rows.map((r) => [r.k, r]));
  const out: Row[] = [];
  const start = new Date(since + "T00:00:00Z").getTime();
  for (let i = 0; i < days; i++) {
    const k = new Date(start + i * 864e5).toISOString().slice(0, 10);
    out.push(map.get(k) ?? { k, views: 0, visitors: 0 });
  }
  return out;
}

function memReport(since: string) {
  const rows = memory.filter((v) => v.day >= since);
  const group = (fn: (v: PageView) => string, limit = 10) => {
    const m = new Map<string, { views: number; v: Set<string> }>();
    for (const r of rows) {
      const k = fn(r);
      const e = m.get(k) ?? { views: 0, v: new Set() };
      e.views++;
      e.v.add(r.visitor);
      m.set(k, e);
    }
    return [...m.entries()]
      .map(([k, e]) => ({ k, views: e.views, visitors: e.v.size }))
      .sort((a, b) => b.views - a.views)
      .slice(0, limit);
  };
  const days = Math.round((Date.now() - new Date(since).getTime()) / 864e5) + 1;
  return {
    since,
    days,
    totals: { views: rows.length, visitors: new Set(rows.map((r) => r.visitor + r.day)).size },
    perDay: fillDays(since, days, group((r) => r.day, 400)),
    pages: group((r) => r.path, 15),
    referrers: group((r) => r.referrer ?? "(direct)", 15),
    locales: group((r) => r.locale ?? "?", 5),
    devices: group((r) => r.device, 5),
    countries: group((r) => r.country ?? "?", 10),
  };
}

export async function saveMessage(db: D1 | undefined, m: { name: string; email: string; topic: string; message: string; locale: string }) {
  if (!db) {
    memMessages.unshift({ id: memMessages.length + 1, ts: Date.now(), ...m, emailed: 0 });
    return memMessages.length;
  }
  const r = await db
    .prepare("INSERT INTO messages (ts, name, email, topic, message, locale) VALUES (?,?,?,?,?,?) RETURNING id")
    .bind(Date.now(), m.name, m.email, m.topic, m.message, m.locale)
    .first<{ id: number }>();
  return r?.id ?? null;
}

export async function markEmailed(db: D1 | undefined, id: number | null) {
  if (db && id) await db.prepare("UPDATE messages SET emailed = 1 WHERE id = ?").bind(id).run();
}

export async function listMessages(db: D1 | undefined, limit = 100) {
  if (!db) return memMessages.slice(0, limit);
  const r = await db.prepare("SELECT * FROM messages ORDER BY ts DESC LIMIT ?").bind(limit).all();
  return r.results;
}
