import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KpiTrendChart } from "@/components/charts/kpi-trend-chart";
import { pick, formatNumber } from "@/lib/localized";
import { kpis, getCommitteeById } from "@/data";
import type { Kpi, KpiCategory, LocalizedText, TrendDirection } from "@/types";

const pageIntro = {
  eyebrow: { ar: "مؤشرات الأداء", en: "Performance Indicators" },
  title: { ar: "لوحة مؤشرات الأداء الرئيسية", en: "KPI Dashboard" },
  description: {
    ar: "متابعة جميع مؤشرات الأداء الرئيسية للنادي مقارنة بمستهدفاتها، مصنّفة حسب الفئة التشغيلية والمالية وفئات الجودة والنمو، مع مسار الأشهر الستة الأخيرة لكل مؤشر.",
    en: "Track every club KPI against its target, grouped by operational, financial, quality, and growth category, with each indicator's six-month trend.",
  },
};

const clubWide: LocalizedText = { ar: "على مستوى النادي", en: "Club-wide" };
const targetLabel: LocalizedText = { ar: "الهدف", en: "Target" };
const currentLabel: LocalizedText = { ar: "الحالي", en: "Current" };

const categories: { key: "all" | KpiCategory; label: LocalizedText; icon: string }[] = [
  { key: "all", label: { ar: "الكل", en: "All" }, icon: "LayoutGrid" },
  { key: "operational", label: { ar: "تشغيلي", en: "Operational" }, icon: "Settings2" },
  { key: "financial", label: { ar: "مالي", en: "Financial" }, icon: "Wallet" },
  { key: "quality", label: { ar: "الجودة", en: "Quality" }, icon: "ShieldCheck" },
  { key: "growth", label: { ar: "النمو", en: "Growth" }, icon: "TrendingUp" },
];

const trendTone: Record<TrendDirection, StatusTone> = {
  up: "good",
  down: "critical",
  flat: "neutral",
};

const trendIcon: Record<TrendDirection, string> = {
  up: "TrendingUp",
  down: "TrendingDown",
  flat: "Minus",
};

function formatKpiNumber(locale: string, value: number, unit: LocalizedText): string {
  const formatted = formatNumber(locale, value);
  return unit.ar === "%" ? `${formatted}%` : `${formatted} ${pick(locale, unit)}`;
}

function KpiCard({ kpi, locale }: { kpi: Kpi; locale: string }) {
  const committee = kpi.committeeId ? getCommitteeById(kpi.committeeId) : null;
  const isPercent = kpi.unit.ar === "%";
  const tone = trendTone[kpi.trend];
  const changeLabel = `${kpi.changePercent > 0 ? "+" : ""}${formatNumber(locale, kpi.changePercent)}%`;

  return (
    <Card className="flex flex-col gap-4 py-5">
      <CardHeader className="gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base leading-tight">{pick(locale, kpi.name)}</CardTitle>
          <StatusBadge tone={tone} label={changeLabel} icon={trendIcon[kpi.trend]} className="shrink-0" />
        </div>
        <CardDescription>
          {committee ? pick(locale, committee.shortName) : pick(locale, clubWide)}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {isPercent ? (
          <ProgressWithLabel
            value={kpi.value}
            label={`${pick(locale, targetLabel)}: ${formatKpiNumber(locale, kpi.target, kpi.unit)}`}
          />
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <StatCard label={pick(locale, currentLabel)} value={formatKpiNumber(locale, kpi.value, kpi.unit)} className="p-3" />
            <StatCard label={pick(locale, targetLabel)} value={formatKpiNumber(locale, kpi.target, kpi.unit)} className="p-3" />
          </div>
        )}
        <KpiTrendChart data={kpi.history} label={pick(locale, kpi.name)} className="h-32 w-full" />
      </CardContent>
    </Card>
  );
}

export default async function KpisPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tCommon = await getTranslations("common");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, pageIntro.eyebrow)}
        title={pick(locale, pageIntro.title)}
        description={pick(locale, pageIntro.description)}
      />

      <Tabs defaultValue="all">
        <TabsList className="h-auto flex-wrap gap-1 bg-muted p-1">
          {categories.map((category) => (
            <TabsTrigger key={category.key} value={category.key} className="gap-1.5 px-3 py-1.5">
              <DynamicIcon name={category.icon} className="size-3.5" />
              {category.key === "all" ? tCommon("all") : pick(locale, category.label)}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => {
          const filtered = category.key === "all" ? kpis : kpis.filter((k) => k.category === category.key);

          return (
            <TabsContent key={category.key} value={category.key} className="mt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((kpi) => (
                  <KpiCard key={kpi.id} kpi={kpi} locale={locale} />
                ))}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
