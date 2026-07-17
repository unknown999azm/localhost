import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectSubNav } from "@/components/dashboard/project-sub-nav";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { SimpleBarChart } from "@/components/charts/simple-bar-chart";
import { pick, formatShortDate } from "@/lib/localized";
import { workStatusInfo } from "@/lib/status-maps";
import { getProjectById, getStagesByProject } from "@/data";

const labels = {
  description: { ar: "نسبة الإنجاز الإجمالية للمشروع مقارنة بمراحله.", en: "The project's overall completion rate compared across its stages." },
  overallProgress: { ar: "نسبة الإنجاز الكلية", en: "Overall progress" },
  stagesRemaining: { ar: "مراحل متبقية", en: "Stages remaining" },
  daysToDeadline: { ar: "أيام حتى الموعد النهائي", en: "Days to deadline" },
  chartTitle: { ar: "الإنجاز حسب المرحلة", en: "Progress by stage" },
  chartDescription: { ar: "مقارنة نسب الإنجاز عبر مراحل المشروع", en: "Comparing completion percentages across the project's stages" },
  tableTitle: { ar: "تفاصيل الإنجاز حسب المرحلة", en: "Stage-by-stage progress" },
  stage: { ar: "المرحلة", en: "Stage" },
  status: { ar: "الحالة", en: "Status" },
  dates: { ar: "الفترة الزمنية", en: "Timeline" },
  progress: { ar: "نسبة الإنجاز", en: "Progress" },
};

export default async function ProjectProgressPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const project = getProjectById(id);
  if (!project) notFound();

  const stages = getStagesByProject(project.id);
  const remainingStages = stages.filter((s) => s.status !== "completed").length;
  // Server Component: re-evaluated per request, so reading the current time
  // here is safe (no client-side memoization/staleness concerns apply).
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const daysToDeadline = Math.max(
    0,
    Math.ceil((new Date(project.endDate).getTime() - now) / (1000 * 60 * 60 * 24)),
  );

  const chartData = stages.map((s) => ({
    label: pick(locale, s.name),
    value: s.progress,
    color: workStatusInfo(s.status).tone === "good" ? "var(--chart-2)" : "var(--chart-1)",
  }));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={pick(locale, project.title)} description={pick(locale, labels.description)} />
      <ProjectSubNav projectId={project.id} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="sm:col-span-1">
          <CardContent className="flex flex-col gap-4 py-2">
            <span className="text-sm text-muted-foreground">{pick(locale, labels.overallProgress)}</span>
            <span className="font-mono text-4xl font-bold tabular-nums text-foreground">{project.progress}%</span>
            <ProgressWithLabel value={project.progress} label={pick(locale, labels.overallProgress)} />
          </CardContent>
        </Card>
        <StatCard label={pick(locale, labels.stagesRemaining)} value={String(remainingStages)} icon="Milestone" />
        <StatCard label={pick(locale, labels.daysToDeadline)} value={String(daysToDeadline)} icon="CalendarClock" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, labels.chartTitle)}</CardTitle>
          <CardDescription>{pick(locale, labels.chartDescription)}</CardDescription>
        </CardHeader>
        <CardContent>
          <SimpleBarChart data={chartData} valueLabel={pick(locale, labels.progress)} className="h-72 w-full" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, labels.tableTitle)}</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{pick(locale, labels.stage)}</TableHead>
                <TableHead>{pick(locale, labels.status)}</TableHead>
                <TableHead>{pick(locale, labels.dates)}</TableHead>
                <TableHead>{pick(locale, labels.progress)}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stages.map((stage) => {
                const status = workStatusInfo(stage.status);
                return (
                  <TableRow key={stage.id}>
                    <TableCell className="font-medium text-foreground">{pick(locale, stage.name)}</TableCell>
                    <TableCell>
                      <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatShortDate(locale, stage.startDate)} — {formatShortDate(locale, stage.endDate)}
                    </TableCell>
                    <TableCell className="w-48">
                      <ProgressWithLabel value={stage.progress} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
