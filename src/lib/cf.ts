import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Minimal D1 typings (avoid pulling all of workers-types into the app). */
export interface D1Stmt {
  bind(...v: unknown[]): D1Stmt;
  run(): Promise<unknown>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}
export interface D1 {
  prepare(sql: string): D1Stmt;
  batch(s: D1Stmt[]): Promise<unknown>;
}
export interface SendEmail {
  send(message: unknown): Promise<void>;
}
export type Env = {
  DB?: D1;
  EMAIL?: SendEmail;
  ANALYTICS_SALT?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_FROM?: string;
  CONTACT_TO?: string;
  STUDIO_ORIGIN?: string;
};

/**
 * Same tables as migrations/0001_init.sql, created on first use so a fresh
 * D1 database works without running migrations by hand. Keep both in sync.
 */
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS pageviews (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, day TEXT NOT NULL, path TEXT NOT NULL, locale TEXT, referrer TEXT, device TEXT, country TEXT, visitor TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_pageviews_day ON pageviews(day)`,
  `CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, topic TEXT, message TEXT NOT NULL, locale TEXT, emailed INTEGER NOT NULL DEFAULT 0)`,
];
let schemaReady: Promise<unknown> | null = null;

function ensureSchema(db: D1) {
  schemaReady ??= db.batch(SCHEMA.map((s) => db.prepare(s))).catch((e) => {
    schemaReady = null; // retry on the next request
    throw e;
  });
  return schemaReady;
}

export async function cfEnv(): Promise<Env> {
  let env: Env;
  try {
    const ctx = await getCloudflareContext({ async: true });
    env = { ...(process.env as Env), ...(ctx.env as unknown as Env) };
  } catch {
    return process.env as Env;
  }
  if (env.DB) await ensureSchema(env.DB);
  return env;
}

export function clientIp(req: Request) {
  return req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
}

export async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
