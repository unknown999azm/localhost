import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { pick } from "@/lib/localized";
import { qualityRecords } from "@/data";
import { QualityTable } from "./quality-table";

const copy = {
  eyebrow: { ar: "الجودة والامتثال", en: "Quality & Compliance" },
  title: { ar: "الجودة والامتثال", en: "Quality & Compliance" },
  description: {
    ar: "متابعة سجلات الامتثال للأطر والمعايير الداخلية، بما في ذلك نتائج التدقيق والمراجعات القادمة.",
    en: "Track compliance records against internal frameworks and standards, including audit scores and upcoming reviews.",
  },
  statAvgScore: { ar: "متوسط نسبة الامتثال", en: "Average Compliance Score" },
  statCompliant: { ar: "سجلات متوافقة", en: "Compliant Records" },
  statNeedsAttention: { ar: "سجلات تحتاج متابعة", en: "Records Needing Attention" },
};

export default async function DashboardQualityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const avgScore = Math.round(
    qualityRecords.reduce((sum, r) => sum + r.scorePercent, 0) / qualityRecords.length,
  );
  const compliantCount = qualityRecords.filter((r) => r.status === "compliant").length;
  const needsAttentionCount = qualityRecords.filter(
    (r) => r.status === "partial" || r.status === "non-compliant",
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label={pick(locale, copy.statAvgScore)} value={`${avgScore}%`} icon="ShieldCheck" />
        <StatCard label={pick(locale, copy.statCompliant)} value={String(compliantCount)} icon="BadgeCheck" />
        <StatCard
          label={pick(locale, copy.statNeedsAttention)}
          value={String(needsAttentionCount)}
          icon="AlertTriangle"
        />
      </div>

      <QualityTable records={qualityRecords} locale={locale} />
    </div>
  );
}
