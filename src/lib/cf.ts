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

export async function cfEnv(): Promise<Env> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return { ...(process.env as Env), ...(env as unknown as Env) };
  } catch {
    return process.env as Env;
  }
}

export function clientIp(req: Request) {
  return req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
}

export async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
