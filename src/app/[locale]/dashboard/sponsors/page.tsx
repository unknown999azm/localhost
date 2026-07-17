import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { pick } from "@/lib/localized";
import { partners } from "@/data";
import { SponsorsTable } from "./sponsors-table";

const copy = {
  eyebrow: { ar: "إدارة الشراكات", en: "Partnership Management" },
  title: { ar: "الرعاة والشركاء", en: "Sponsors & Partners" },
  description: {
    ar: "قائمة بجميع رعاة وشركاء النادي مع فئاتهم ومواقعهم الإلكترونية وتاريخ الشراكة.",
    en: "A list of all club sponsors and partners with their tier, website, and partnership date.",
  },
  addSponsor: { ar: "إضافة راعٍ", en: "Add Sponsor" },
};

export default async function DashboardSponsorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
        actions={
          <Button>
            <DynamicIcon name="HandCoins" />
            {pick(locale, copy.addSponsor)}
          </Button>
        }
      />

      <SponsorsTable partners={partners} locale={locale} />
    </div>
  );
}
