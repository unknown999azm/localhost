import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { AvatarStack } from "@/components/shared/avatar-stack";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { KpiTrendChart } from "@/components/charts/kpi-trend-chart";
import { SimpleBarChart } from "@/components/charts/simple-bar-chart";
import { SimpleDonutChart } from "@/components/charts/simple-donut-chart";
import { pick, formatShortDate } from "@/lib/localized";
import { workStatusInfo, riskSeverityInfo } from "@/lib/status-maps";
import {
  kpis,
  committees,
  projects,
  meetings,
  risks,
  getMemberById,
  getCommitteeById,
} from "@/data";

export default async function DashboardOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("dashboardHome");
  const tCommon = await getTranslations("common");

  const headline = kpis.filter((k) =>
    ["kp-01", "kp-03", "kp-05", "kp-08"].includes(k.id),
  );
  const flagshipKpi = kpis.find((k) => k.id === "kp-01")!;

  const committeeBars = committees.map((c) => ({
    label: pick(locale, c.shortName),
    value: c.performanceScore,
    color: `var(--chart-${c.chartSlot})`,
  }));

  const statusCounts = projects.reduce<Record<string, number>>((acc, p) => {
    acc[p.status] = (acc[p.status] ?? 0) + 1;
    return acc;
  }, {});
  const donutColors: Record<string, string> = {
    planning: "var(--chart-3)",
    "in-progress": "var(--chart-1)",
    "on-hold": "var(--chart-5)",
    "at-risk": "var(--chart-6)",
    completed: "var(--chart-2)",
    cancelled: "var(--chart-8)",
  };
  const donutData = Object.entries(statusCounts).map(([status, value]) => {
    const info = workStatusInfo(status as never);
    return { key: status, label: pick(locale, { ar: info.ar, en: info.en }), value, color: donutColors[status] };
  });

  const activeProjects = projects
    .filter((p) => p.status === "in-progress" || p.status === "at-risk")
    .slice(0, 5);

  const upcomingMeetings = meetings.filter((m) => m.status === "scheduled").slice(0, 4);
  const topRisks = [...risks].sort((a, b) => b.probability * b.impact - a.probability * a.impact).slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        actions={
          <Button variant="outline" render={<Link href="/dashboard/kpis" />}>
            <DynamicIcon name="Gauge" />
            {t("viewAllKpis")}
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {headline.map((kpi) => (
          <StatCard
            key={kpi.id}
            label={pick(locale, kpi.name)}
            value={`${kpi.value}${kpi.unit.ar === "%" ? "%" : ""}`}
            icon="Gauge"
            trend={kpi.trend}
            changeLabel={`${kpi.changePercent > 0 ? "+" : ""}${kpi.changePercent}%`}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{pick(locale, flagshipKpi.name)}</CardTitle>
            <CardDescription>{t("kpiTrendDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <KpiTrendChart data={flagshipKpi.history} label={pick(locale, flagshipKpi.name)} className="h-64 w-full" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("projectStatusTitle")}</CardTitle>
            <CardDescription>{t("projectStatusDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleDonutChart data={donutData} className="h-64 w-full" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>{t("activeProjectsTitle")}</CardTitle>
              <CardDescription>{t("activeProjectsDescription")}</CardDescription>
            </div>
            <Button variant="ghost" size="sm" render={<Link href="/dashboard/projects" />}>
              {tCommon("viewAll")}
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {activeProjects.map((project) => {
              const status = workStatusInfo(project.status);
              const owner = getMemberById(project.ownerId);
              const committee = getCommitteeById(project.committeeId);
              const team = project.teamIds.map((id) => getMemberById(id)).filter(Boolean) as NonNullable<
                ReturnType<typeof getMemberById>
              >[];
              return (
                <Link
                  key={project.id}
                  href={`/dashboard/projects/${project.id}`}
                  className="flex flex-col gap-3 rounded-lg p-4 transition-colors hover:bg-accent/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{pick(locale, project.title)}</span>
                      <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {committee ? pick(locale, committee.shortName) : ""} · {owner ? pick(locale, owner.name) : ""}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 sm:w-56">
                    <ProgressWithLabel value={project.progress} className="flex-1" />
                    <AvatarStack
                      people={team.map((m) => ({ id: m.id, name: pick(locale, m.name), avatarUrl: m.avatarUrl }))}
                    />
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("committeePerformanceTitle")}</CardTitle>
            <CardDescription>{t("committeePerformanceDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={committeeBars} valueLabel={t("committeePerformanceTitle")} layout="horizontal" className="h-72 w-full" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{t("upcomingMeetingsTitle")}</CardTitle>
            <Button variant="ghost" size="sm" render={<Link href="/dashboard/meetings" />}>
              {tCommon("viewAll")}
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {upcomingMeetings.map((meeting) => (
              <div key={meeting.id} className="flex items-center gap-3 rounded-lg p-3">
                <span className="flex size-9 shrink-0 flex-col items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                  <DynamicIcon name="Video" className="size-4" />
                </span>
                <div className="flex flex-1 flex-col">
                  <span className="text-sm font-medium text-foreground">{pick(locale, meeting.title)}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatShortDate(locale, meeting.date)} · {meeting.time}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{t("topRisksTitle")}</CardTitle>
            <Button variant="ghost" size="sm" render={<Link href="/dashboard/risks" />}>
              {tCommon("viewAll")}
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {topRisks.map((risk) => {
              const severity = riskSeverityInfo(risk.severity);
              return (
                <div key={risk.id} className="flex items-center justify-between gap-3 rounded-lg p-3">
                  <span className="text-sm font-medium text-foreground">{pick(locale, risk.title)}</span>
                  <StatusBadge tone={severity.tone} label={locale === "ar" ? severity.ar : severity.en} showIcon={false} />
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
