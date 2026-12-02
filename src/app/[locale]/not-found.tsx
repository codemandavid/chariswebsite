import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <PageHero eyebrow="404" title={t("title")} intro={t("text")}>
      <Link href="/" className="btn-light uppercase tracking-[0.14em]">{t("home")}</Link>
    </PageHero>
  );
}
