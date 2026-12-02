"use client";

import Script from "next/script";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function ContactForm({ email }: { email: string }) {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
      // Reset the Turnstile widget so the visitor can retry
      (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <div className="fire-bg mx-auto grid size-14 place-items-center rounded-full text-white">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M5 12l5 5L20 7" /></svg>
        </div>
        <p className="mt-5 text-lg text-night">{t("sent")}</p>
      </div>
    );
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-night/15 bg-white px-4 py-3 text-night placeholder:text-muted/60 focus:border-flame focus:ring-2 focus:ring-flame/20 focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      {SITE_KEY ? <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer /> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-night">
          {t("name")}
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium text-night">
          {t("email")}
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block text-sm font-medium text-night">
        {t("topic")}
        <select name="topic" className={field} defaultValue="general">
          {(["general", "visit", "prayer", "serve"] as const).map((k) => (
            <option key={k} value={k}>{t(`topics.${k}`)}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-night">
        {t("message")}
        <textarea name="message" required minLength={5} maxLength={5000} rows={6} className={field} />
      </label>
      {/* Honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-1 size-4 accent-flame" />
        <span>{t("consent")}</span>
      </label>
      {SITE_KEY ? <div className="cf-turnstile" data-sitekey={SITE_KEY} data-language={locale} data-theme="light" /> : null}
      {state === "error" ? (
        <p role="alert" className="rounded-xl bg-flame/10 px-4 py-3 text-sm text-flame">
          {t("error", { email })}
        </p>
      ) : null}
      <button type="submit" disabled={state === "sending"} className="btn-fire w-full uppercase tracking-[0.14em] disabled:opacity-60 sm:w-auto">
        {state === "sending" ? t("sending") : t("send")}
      </button>
    </form>
  );
}
