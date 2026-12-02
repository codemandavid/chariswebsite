import { cfEnv, clientIp, type Env } from "@/lib/cf";
import { markEmailed, saveMessage } from "@/lib/analytics-store";

const TOPICS: Record<string, string> = {
  general: "General question",
  visit: "Planning a visit",
  prayer: "Prayer request",
  serve: "Wants to get involved",
};

const clean = (v: unknown, max: number) => String(v ?? "").replace(/\r/g, "").trim().slice(0, max);

export async function POST(req: Request) {
  const env = await cfEnv();
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "bad_request" }, { status: 400 });

  // Honeypot: silently accept
  if (clean(body.website, 100)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  const topic = TOPICS[clean(body.topic, 20)] ? clean(body.topic, 20) : "general";
  const locale = body.locale === "de" ? "de" : "en";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5 || !body.consent) {
    return Response.json({ error: "invalid" }, { status: 422 });
  }

  // Turnstile (required when a secret is configured)
  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(body["cf-turnstile-response"], 4096);
    const form = new FormData();
    form.append("secret", env.TURNSTILE_SECRET_KEY);
    form.append("response", token);
    form.append("remoteip", clientIp(req));
    const v = (await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form })
      .then((r) => r.json())
      .catch(() => ({ success: false }))) as { success: boolean };
    if (!v.success) return Response.json({ error: "captcha" }, { status: 403 });
  }

  let id: number | null = null;
  try {
    id = await saveMessage(env.DB, { name, email, topic, message, locale });
  } catch (err) {
    console.error("[contact] save failed", err);
  }

  const emailed = await sendMail(env, { name, email, topic: TOPICS[topic], message, locale });
  if (emailed) await markEmailed(env.DB, id).catch(() => {});

  if (!id && !emailed) return Response.json({ error: "unavailable" }, { status: 503 });
  return Response.json({ ok: true });
}

/** Sends via the Cloudflare Email Routing `send_email` binding, if configured. */
async function sendMail(
  env: Env,
  m: { name: string; email: string; topic: string; message: string; locale: string },
): Promise<boolean> {
  if (!env.EMAIL || !env.CONTACT_FROM || !env.CONTACT_TO) return false;
  try {
    // Resolved by the Workers runtime, not by the Next.js bundler.
    const mod = "cloudflare:email";
    const { EmailMessage } = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ mod)) as {
      EmailMessage: new (from: string, to: string, raw: string) => unknown;
    };
    const subject = `Website: ${m.topic} – ${m.name}`;
    const encSubject = `=?UTF-8?B?${btoa(String.fromCharCode(...new TextEncoder().encode(subject)))}?=`;
    const text = `${m.message}\n\n— \nName: ${m.name}\nEmail: ${m.email}\nTopic: ${m.topic}\nLanguage: ${m.locale.toUpperCase()}\n`;
    const bodyB64 = btoa(String.fromCharCode(...new TextEncoder().encode(text))).replace(/.{76}/g, "$&\r\n");
    const raw = [
      `From: Charis Haus Website <${env.CONTACT_FROM}>`,
      `To: <${env.CONTACT_TO}>`,
      `Reply-To: ${m.name.replace(/[<>"\r\n]/g, "")} <${m.email}>`,
      `Subject: ${encSubject}`,
      `Message-ID: <${crypto.randomUUID()}@${env.CONTACT_FROM.split("@")[1]}>`,
      `Date: ${new Date().toUTCString()}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "",
      bodyB64,
    ].join("\r\n");
    await env.EMAIL.send(new EmailMessage(env.CONTACT_FROM, env.CONTACT_TO, raw));
    return true;
  } catch (err) {
    console.error("[contact] email failed", err);
    return false;
  }
}
