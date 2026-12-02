import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { LegalPage } from "@/components/Legal";

export async function generateMetadata({ params }: PageProps<"/[locale]/imprint">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "legal" });
  return pageMetadata({ locale, pathname: "/imprint", title: t("imprintTitle"), description: "Impressum – Charis Haus Berlin", noindex: true });
}

export default async function ImprintPage({ params }: PageProps<"/[locale]/imprint">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [s, t] = await Promise.all([getSettings(), getTranslations("legal")]);
  return (
    <LegalPage title={t("imprintTitle")}>
      <p><strong>Angaben gemäß § 5 DDG</strong></p>
      <p>
        Charis Haus Berlin<br />
        <mark>[Rechtsträger / Verein, z. B. „Charis Haus Berlin e.V.“]</mark><br />
        <mark>[Postanschrift]</mark>
      </p>
      <p><strong>Vertreten durch:</strong> <mark>[Name der vertretungsberechtigten Person(en)]</mark></p>
      <p>
        <strong>Kontakt:</strong><br />
        E-Mail: <a href={`mailto:${s.email}`}>{s.email}</a><br />
        <mark>[Telefon]</mark>
      </p>
      <p><strong>Registereintrag:</strong> <mark>[Vereinsregister, Registergericht, Registernummer – falls vorhanden]</mark></p>
      <p><strong>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:</strong> <mark>[Name, Anschrift]</mark></p>
      {locale === "en" ? (
        <p className="text-base text-muted">This legal notice (Impressum) is required by German law and is provided in German.</p>
      ) : null}
    </LegalPage>
  );
}
