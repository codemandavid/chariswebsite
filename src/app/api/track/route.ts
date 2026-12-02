import { cfEnv, clientIp, sha256 } from "@/lib/cf";
import { insertView } from "@/lib/analytics-store";

const BOT = /bot|crawl|spider|slurp|bing|facebookexternalhit|preview|headless|lighthouse|pingdom|uptime|monitor/i;

export async function POST(req: Request) {
  try {
    const ua = req.headers.get("user-agent") || "";
    if (!ua || BOT.test(ua) || req.headers.get("dnt") === "1") return new Response(null, { status: 204 });

    const body = (await req.json().catch(() => ({}))) as { path?: string; locale?: string; referrer?: string; w?: number };
    const path = String(body.path || "/").slice(0, 200).split("?")[0];
    if (!path.startsWith("/")) return new Response(null, { status: 204 });

    const env = await cfEnv();
    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    const salt = env.ANALYTICS_SALT || "charis-dev-salt";
    // Daily-rotating hash: cannot be linked across days, no IP stored.
    const visitor = (await sha256(`${salt}|${day}|${clientIp(req)}|${ua}`)).slice(0, 24);

    let referrer: string | null = null;
    try {
      if (body.referrer) {
        const r = new URL(body.referrer);
        const self = new URL(req.url).hostname;
        if (r.hostname && r.hostname !== self) referrer = r.hostname.replace(/^www\./, "");
      }
    } catch {
      /* ignore */
    }

    const w = Number(body.w) || 0;
    const device = /mobile|iphone|android(?!.*tablet)/i.test(ua) || (w && w < 640) ? "mobile" : /ipad|tablet/i.test(ua) || (w && w < 1024) ? "tablet" : "desktop";
    const country = req.headers.get("cf-ipcountry");
    const locale = body.locale === "de" || body.locale === "en" ? body.locale : null;

    await insertView(env.DB, { ts: now.getTime(), day, path, locale, referrer, device, country, visitor });
  } catch (err) {
    console.error("[track]", err);
  }
  return new Response(null, { status: 204 });
}
