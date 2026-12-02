import "server-only";

const cache = new Map<string, { ok: boolean; until: number }>();

/**
 * Admin API auth: the Sanity Studio sends the logged-in editor's Sanity token.
 * We accept it only if that user can read this Sanity project (i.e. is a member).
 * For local development without Sanity, set ADMIN_DEV_TOKEN and send it instead.
 */
export async function isAdmin(req: Request): Promise<boolean> {
  const auth = req.headers.get("authorization") || "";
  const token = auth.replace(/^Bearer\s+/i, "").trim();
  if (!token) return false;

  const devToken = process.env.ADMIN_DEV_TOKEN;
  if (devToken && process.env.NODE_ENV !== "production" && token === devToken) return true;

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (!projectId) return false;

  const hit = cache.get(token);
  if (hit && hit.until > Date.now()) return hit.ok;

  let ok = false;
  try {
    const res = await fetch(`https://api.sanity.io/v2021-06-07/projects/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    ok = res.ok;
  } catch {
    ok = false;
  }
  cache.set(token, { ok, until: Date.now() + 5 * 60_000 });
  if (cache.size > 500) cache.delete(cache.keys().next().value!);
  return ok;
}

export function corsHeaders(req: Request, allowed: string | undefined) {
  const origin = req.headers.get("origin") || "";
  const list = [allowed, "http://localhost:3333"].filter(Boolean) as string[];
  const allow = list.includes(origin) || /^https:\/\/[a-z0-9-]+\.sanity\.studio$/.test(origin) ? origin : "";
  return {
    "Access-Control-Allow-Origin": allow || "null",
    "Access-Control-Allow-Headers": "authorization, content-type",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  } as Record<string, string>;
}
