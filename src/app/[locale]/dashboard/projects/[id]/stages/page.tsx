import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectSubNav } from "@/components/dashboard/project-sub-nav";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { EmptyState } from "@/components/shared/empty-state";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { pick, formatShortDate } from "@/lib/localized";
import { workStatusInfo } from "@/lib/status-maps";
import { getProjectById, getStagesByProject } from "@/data";

const labels = {
  description: { ar: "الجدول الزمني لمراحل تنفيذ المشروع من البداية إلى الإطلاق.", en: "The timeline of the project's execution stages from kickoff to launch." },
  deliverables: { ar: "المخرجات", en: "Deliverables" },
  empty: { ar: "لا توجد مراحل مسجلة لهذا المشروع بعد.", en: "No stages have been recorded for this project yet." },
};

export default async function ProjectStagesPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const project = getProjectById(id);
  if (!project) notFound();

  const stages = getStagesByProject(project.id);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={pick(locale, project.title)} description={pick(locale, labels.description)} />
      <ProjectSubNav projectId={project.id} />

      {stages.length === 0 ? (
        <EmptyState
          icon="Milestone"
          title={pick(locale, labels.empty)}
        />
      ) : (
        <ol className="relative flex flex-col gap-6 ps-4">
          <div className="absolute top-1 bottom-1 start-[1.35rem] w-px bg-border" aria-hidden />
          {stages.map((stage) => {
            const status = workStatusInfo(stage.status);
            return (
              <li key={stage.id} className="relative flex gap-4">
                <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card font-mono text-sm font-semibold text-foreground">
                  {stage.order}
                </span>
                <div className="flex flex-1 flex-col gap-3 rounded-lg bg-card p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{pick(locale, stage.name)}</h3>
                      <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />
                    </div>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <DynamicIcon name="Calendar" className="size-3.5" />
                      {formatShortDate(locale, stage.startDate)} — {formatShortDate(locale, stage.endDate)}
                    </span>
                  </div>

                  <ProgressWithLabel value={stage.progress} />

                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-muted-foreground">{pick(locale, labels.deliverables)}</span>
                    <ul className="flex flex-col gap-1.5">
                      {stage.deliverables.map((deliverable, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                          <DynamicIcon name="CheckCircle2" className="mt-0.5 size-4 shrink-0 text-status-good" />
                          {pick(locale, deliverable)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
