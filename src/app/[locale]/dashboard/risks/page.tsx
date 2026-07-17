import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { RiskMatrix } from "@/components/charts/risk-matrix";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { pick } from "@/lib/localized";
import { risks } from "@/data";
import { RisksTable } from "./risks-table";

const copy = {
  eyebrow: { ar: "إدارة المخاطر", en: "Risk Management" },
  title: { ar: "مصفوفة المخاطر", en: "Risk Matrix" },
  description: {
    ar: "رصد وتصنيف مخاطر النادي حسب الاحتمالية والتأثير، مع متابعة حالة المعالجة والمالك المسؤول عن كل خطر.",
    en: "Tracking and classifying club risks by probability and impact, with mitigation status and the owner responsible for each risk.",
  },
  matrixTitle: { ar: "مصفوفة الاحتمالية والتأثير", en: "Probability × Impact Matrix" },
  matrixDescription: {
    ar: "كل خلية تمثل حاصل ضرب الاحتمالية في التأثير، والرقم الدائري يشير إلى عدد المخاطر في تلك الخلية.",
    en: "Each cell shows the probability-by-impact score; the circular badge indicates how many risks fall in that cell.",
  },
  legendTitle: { ar: "دلالة الألوان", en: "Legend" },
};

const severityLegend: { tone: "good" | "warning" | "serious" | "critical"; label: { ar: string; en: string } }[] = [
  { tone: "good", label: { ar: "منخفضة", en: "Low" } },
  { tone: "warning", label: { ar: "متوسطة", en: "Medium" } },
  { tone: "serious", label: { ar: "عالية", en: "High" } },
  { tone: "critical", label: { ar: "حرجة", en: "Critical" } },
];

export default async function DashboardRisksPage({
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
      />

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, copy.matrixTitle)}</CardTitle>
          <CardDescription>{pick(locale, copy.matrixDescription)}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <RiskMatrix risks={risks} />
          <div className="flex flex-col gap-2 border-t border-border pt-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {pick(locale, copy.legendTitle)}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {severityLegend.map((item) => (
                <StatusBadge key={item.tone} tone={item.tone} label={pick(locale, item.label)} showIcon={false} />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <RisksTable risks={risks} locale={locale} />
    </div>
  );
}
