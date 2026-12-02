import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { LegalPage } from "@/components/Legal";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "legal" });
  return pageMetadata({ locale, pathname: "/privacy", title: t("privacyTitle"), description: t("privacyTitle") + " – Charis Haus Berlin", noindex: true });
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [s, t] = await Promise.all([getSettings(), getTranslations("legal")]);
  const mail = <a href={`mailto:${s.email}`}>{s.email}</a>;

  if (locale === "de") {
    return (
      <LegalPage title={t("privacyTitle")}>
        <p><mark>Vorlage – bitte vor Veröffentlichung rechtlich prüfen lassen.</mark></p>
        <h2>Verantwortlicher</h2>
        <p>Charis Haus Berlin, <mark>[Rechtsträger & Anschrift]</mark>, E-Mail: {mail}</p>
        <h2>Hosting</h2>
        <p>Diese Website wird über Cloudflare (Cloudflare, Inc.) ausgeliefert. Dabei werden technisch notwendige Daten (z. B. IP-Adresse, Zeitpunkt, angeforderte Seite) kurzfristig verarbeitet, um die Website sicher bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO).</p>
        <h2>Besucherstatistik ohne Cookies</h2>
        <p>Wir erfassen anonyme Seitenaufrufe (Seite, Sprache, Gerätetyp, Land, Herkunftsseite), um unsere Website zu verbessern. Es werden keine Cookies gesetzt und keine IP-Adressen gespeichert. Zur Zählung eindeutiger Besuche wird ein täglich wechselnder, gesalzener Hash gebildet, der keinen Rückschluss auf Personen zulässt. Die Daten werden nach 13 Monaten gelöscht. Wenn dein Browser „Do Not Track“ sendet, wird nichts erfasst.</p>
        <h2>Kontaktformular</h2>
        <p>Wenn du uns über das Formular schreibst, verarbeiten wir Name, E-Mail-Adresse und Nachricht, um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. a und b DSGVO). Zum Schutz vor Spam nutzen wir Cloudflare Turnstile. Nachrichten werden gelöscht, sobald sie nicht mehr benötigt werden.</p>
        <h2>Karte</h2>
        <p>Auf der Kontaktseite wird eine Karte von OpenStreetMap eingebunden. Beim Laden wird deine IP-Adresse an die OpenStreetMap Foundation übermittelt.</p>
        <h2>Sprachauswahl</h2>
        <p>Wenn du die Sprache wechselst, speichern wir deine Wahl in einem technisch notwendigen Cookie (NEXT_LOCALE).</p>
        <h2>Deine Rechte</h2>
        <p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde. Schreib uns an {mail}.</p>
      </LegalPage>
    );
  }
  return (
    <LegalPage title={t("privacyTitle")}>
      <p><mark>Template – please have this reviewed before publishing. The German version is legally binding.</mark></p>
      <h2>Controller</h2>
      <p>Charis Haus Berlin, <mark>[legal entity & address]</mark>, email: {mail}</p>
      <h2>Hosting</h2>
      <p>This website is delivered via Cloudflare (Cloudflare, Inc.). Technically necessary data (e.g. IP address, time, requested page) is processed briefly to deliver the site securely (Art. 6(1)(f) GDPR).</p>
      <h2>Cookieless visitor statistics</h2>
      <p>We record anonymous page views (page, language, device type, country, referring site) to improve our website. No cookies are set and no IP addresses are stored. To count unique visits we use a salted hash that changes daily and cannot identify you. Data is deleted after 13 months. If your browser sends “Do Not Track”, nothing is recorded.</p>
      <h2>Contact form</h2>
      <p>If you write to us through the form, we process your name, email address and message to answer your request (Art. 6(1)(a) and (b) GDPR). We use Cloudflare Turnstile to protect against spam. Messages are deleted once no longer needed.</p>
      <h2>Map</h2>
      <p>The contact page embeds a map from OpenStreetMap. Loading it transmits your IP address to the OpenStreetMap Foundation.</p>
      <h2>Language choice</h2>
      <p>If you switch language, your choice is stored in a strictly necessary cookie (NEXT_LOCALE).</p>
      <h2>Your rights</h2>
      <p>You have the right to access, rectification, erasure, restriction, data portability and objection, and the right to lodge a complaint with a supervisory authority. Contact us at {mail}.</p>
    </LegalPage>
  );
}
