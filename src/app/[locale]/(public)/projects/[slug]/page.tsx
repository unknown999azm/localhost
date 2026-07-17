import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { AvatarStack } from "@/components/shared/avatar-stack";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { RevealGroup } from "@/components/shared/reveal";
import { pick, formatDate, formatCurrency } from "@/lib/localized";
import { workStatusInfo, priorityInfo } from "@/lib/status-maps";
import { getProjectBySlug, getCommitteeById, getMemberById, getStagesByProject } from "@/data";

const copy = {
  backToProjects: { ar: "العودة إلى المشاريع", en: "Back to projects" },
  about: { ar: "نبذة عن المشروع", en: "About the project" },
  committee: { ar: "اللجنة المسؤولة", en: "Responsible committee" },
  owner: { ar: "مالك المشروع", en: "Project owner" },
  timeline: { ar: "الجدول الزمني", en: "Timeline" },
  budgetSpent: { ar: "المصروف من الموازنة", en: "Budget spent" },
  team: { ar: "فريق العمل", en: "Project team" },
  stages: { ar: "مراحل المشروع", en: "Project stages" },
  stagesSubtitle: {
    ar: "التقدّم المرحلي في تنفيذ المشروع من البداية حتى الإطلاق.",
    en: "Stage-by-stage progress of the project from kickoff to launch.",
  },
  deliverables: { ar: "المخرجات", en: "Deliverables" },
  noStages: { ar: "لم تُحدَّد مراحل لهذا المشروع بعد.", en: "No stages have been defined for this project yet." },
  overallProgress: { ar: "نسبة الإنجاز الكلية", en: "Overall progress" },
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const t = await getTranslations("common");

  const committee = getCommitteeById(project.committeeId);
  const owner = getMemberById(project.ownerId);
  const team = project.teamIds
    .map((id) => getMemberById(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const stages = getStagesByProject(project.id);

  const status = workStatusInfo(project.status);
  const priority = priorityInfo(project.priority);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-900">
        <div className="relative h-72 w-full sm:h-96">
          <ImageOrPlaceholder
            src={project.coverImage}
            alt={pick(locale, project.title)}
            fill
            priority
            icon="FolderKanban"
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/70 to-brand-900/20" />
        </div>
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pb-10 sm:px-6 lg:px-8">
            <Link
              href="/projects"
              className="inline-flex w-fit items-center gap-1.5 text-sm text-brand-100/80 transition-colors hover:text-white"
            >
              <DynamicIcon name="ArrowRight" className="size-4 rtl:rotate-180" />
              {pick(locale, copy.backToProjects)}
            </Link>
            {committee && (
              <span className="text-xs font-semibold uppercase tracking-wide text-gold-400">
                {pick(locale, committee.name)}
              </span>
            )}
            <h1 className="max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {pick(locale, project.title)}
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-brand-100/80 sm:text-base">
              {pick(locale, project.summary)}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />
              <StatusBadge tone={priority.tone} label={locale === "ar" ? priority.ar : priority.en} showIcon={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main column */}
          <div className="flex flex-col gap-8 lg:col-span-2">
            <div className="flex flex-col gap-4 rounded-lg bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">{pick(locale, copy.about)}</h2>
              <p className="text-sm leading-7 text-muted-foreground">{pick(locale, project.description)}</p>
              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  <RevealGroup stagger={40}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </RevealGroup>
                </div>
              )}
              <div className="pt-2">
                <ProgressWithLabel value={project.progress} label={pick(locale, copy.overallProgress)} />
              </div>
            </div>

            {/* Stages timeline */}
            <div className="flex flex-col gap-6 rounded-lg bg-card p-6">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-foreground">{pick(locale, copy.stages)}</h2>
                <p className="text-sm text-muted-foreground">{pick(locale, copy.stagesSubtitle)}</p>
              </div>

              {stages.length === 0 ? (
                <p className="text-sm text-muted-foreground">{pick(locale, copy.noStages)}</p>
              ) : (
                <ol className="flex flex-col gap-6">
                  {stages.map((stage, index) => {
                    const stageStatus = workStatusInfo(stage.status);
                    return (
                      <li key={stage.id} className="relative flex gap-4 ps-8">
                        <span className="absolute start-0 top-0.5 flex size-6 items-center justify-center rounded-full border-2 border-gold-600 bg-card text-xs font-semibold text-gold-600 dark:border-gold-400 dark:text-gold-400">
                          {index + 1}
                        </span>
                        {index < stages.length - 1 && (
                          <span className="absolute start-[11px] top-7 h-[calc(100%-0.75rem)] w-px bg-border" />
                        )}
                        <div className="flex flex-1 flex-col gap-3 pb-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-semibold text-foreground">{pick(locale, stage.name)}</h3>
                            <StatusBadge tone={stageStatus.tone} label={locale === "ar" ? stageStatus.ar : stageStatus.en} />
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(locale, stage.startDate)} — {formatDate(locale, stage.endDate)}
                          </p>
                          <ProgressWithLabel value={stage.progress} label={t("progress")} className="max-w-sm" />
                          {stage.deliverables.length > 0 && (
                            <div className="flex flex-col gap-1.5 pt-1">
                              <span className="text-xs font-medium text-muted-foreground">
                                {pick(locale, copy.deliverables)}
                              </span>
                              <ul className="flex flex-col gap-1">
                                {stage.deliverables.map((deliverable) => (
                                  <li
                                    key={pick(locale, deliverable)}
                                    className="flex items-center gap-2 text-sm text-foreground"
                                  >
                                    <DynamicIcon name="CircleCheck" className="size-3.5 shrink-0 text-gold-600 dark:text-gold-400" />
                                    {pick(locale, deliverable)}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 rounded-lg bg-card p-6">
              <dl className="flex flex-col gap-4 text-sm">
                {committee && (
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-muted-foreground">{pick(locale, copy.committee)}</dt>
                    <dd className="text-end font-medium text-foreground">
                      <Link href={`/committees/${committee.slug}`} className="hover:text-gold-600 dark:hover:text-gold-400">
                        {pick(locale, committee.name)}
                      </Link>
                    </dd>
                  </div>
                )}
                {owner && (
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-muted-foreground">{pick(locale, copy.owner)}</dt>
                    <dd className="text-end font-medium text-foreground">{pick(locale, owner.name)}</dd>
                  </div>
                )}
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{t("startDate")}</dt>
                  <dd className="text-end font-medium text-foreground">{formatDate(locale, project.startDate)}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{t("endDate")}</dt>
                  <dd className="text-end font-medium text-foreground">{formatDate(locale, project.endDate)}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{t("budget")}</dt>
                  <dd className="text-end font-medium text-foreground">
                    {formatCurrency(locale, project.budgetAllocated, project.currency)}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{pick(locale, copy.budgetSpent)}</dt>
                  <dd className="text-end font-medium text-foreground">
                    {formatCurrency(locale, project.budgetSpent, project.currency)}
                  </dd>
                </div>
              </dl>
            </div>

            {team.length > 0 && (
              <div className="flex flex-col gap-4 rounded-lg bg-card p-6">
                <h2 className="text-sm font-semibold text-foreground">{pick(locale, copy.team)}</h2>
                <AvatarStack
                  people={team.map((member) => ({
                    id: member.id,
                    name: pick(locale, member.name),
                    avatarUrl: member.avatarUrl,
                  }))}
                  size="md"
                  max={6}
                />
                <ul className="flex flex-col gap-2 pt-1">
                  {team.map((member) => (
                    <li key={member.id} className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-foreground">{pick(locale, member.name)}</span>
                      <span className="text-xs text-muted-foreground">{pick(locale, member.role)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Button className="h-11" render={<Link href="/contact" />}>
              <DynamicIcon name="MessageSquare" className="size-4" />
              {t("learnMore")}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
