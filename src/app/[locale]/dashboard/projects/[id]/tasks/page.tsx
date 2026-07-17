import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectSubNav } from "@/components/dashboard/project-sub-nav";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { EmptyState } from "@/components/shared/empty-state";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { pick, formatShortDate } from "@/lib/localized";
import { taskStatusInfo, priorityInfo } from "@/lib/status-maps";
import { getProjectById, getTasksByProject, getMemberById } from "@/data";
import type { TaskStatus } from "@/types";

const labels = {
  description: { ar: "لوحة توزيع المهام حسب حالة الإنجاز.", en: "A board of tasks distributed by their completion status." },
  empty: { ar: "لا توجد مهام في هذه الحالة.", en: "No tasks in this status." },
  due: { ar: "الاستحقاق", en: "Due" },
};

const columns: TaskStatus[] = ["todo", "in-progress", "review", "done", "blocked"];

export default async function ProjectTasksPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const project = getProjectById(id);
  if (!project) notFound();

  const tasks = getTasksByProject(project.id);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={pick(locale, project.title)} description={pick(locale, labels.description)} />
      <ProjectSubNav projectId={project.id} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {columns.map((column) => {
          const info = taskStatusInfo(column);
          const columnTasks = tasks.filter((t) => t.status === column);
          return (
            <div key={column} className="flex flex-col gap-3 rounded-lg bg-secondary/30 p-3">
              <div className="flex items-center justify-between gap-2">
                <StatusBadge tone={info.tone} label={locale === "ar" ? info.ar : info.en} />
                <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
                  {columnTasks.length}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {columnTasks.length === 0 ? (
                  <EmptyState icon="Inbox" title={pick(locale, labels.empty)} />
                ) : (
                  columnTasks.map((task) => {
                    const assignee = getMemberById(task.assigneeId);
                    const priority = priorityInfo(task.priority);
                    return (
                      <div key={task.id} className="flex flex-col gap-2.5 rounded-lg bg-card p-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium leading-5 text-foreground">{pick(locale, task.title)}</p>
                        </div>

                        <StatusBadge tone={priority.tone} label={locale === "ar" ? priority.ar : priority.en} showIcon={false} className="self-start" />

                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Avatar size="sm">
                              <AvatarImage src={assignee?.avatarUrl} alt={assignee ? pick(locale, assignee.name) : ""} />
                              <AvatarFallback>
                                {assignee ? pick(locale, assignee.name).slice(0, 2) : "?"}
                              </AvatarFallback>
                            </Avatar>
                            <span className="truncate text-xs text-muted-foreground">
                              {assignee ? pick(locale, assignee.name) : "—"}
                            </span>
                          </div>
                          <span className="flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
                            <DynamicIcon name="Calendar" className="size-3" />
                            {formatShortDate(locale, task.dueDate)}
                          </span>
                        </div>

                        <ProgressWithLabel value={task.progress} className="gap-1" />
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
