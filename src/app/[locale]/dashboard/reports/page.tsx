import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { pick } from "@/lib/localized";
import { reports } from "@/data";
import { ReportsTable } from "./reports-table";

const copy = {
  eyebrow: { ar: "التقارير", en: "Reports" },
  title: { ar: "التقارير", en: "Reports" },
  description: {
    ar: "قائمة بجميع التقارير الدورية والمشاريعية واللجانية الصادرة عن النادي مع حالتها وتاريخ نشرها.",
    en: "A list of all periodic, project, and committee reports issued by the club, with their status and publish date.",
  },
  newReport: { ar: "تقرير جديد", en: "New Report" },
};

export default async function DashboardReportsPage({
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
            <DynamicIcon name="Plus" />
            {pick(locale, copy.newReport)}
          </Button>
        }
      />

      <ReportsTable reports={reports} locale={locale} />
    </div>
  );
}
