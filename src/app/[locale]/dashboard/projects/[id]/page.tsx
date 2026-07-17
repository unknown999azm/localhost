import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectSubNav } from "@/components/dashboard/project-sub-nav";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { AvatarStack } from "@/components/shared/avatar-stack";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { pick, formatDate, formatCurrency } from "@/lib/localized";
import { workStatusInfo, priorityInfo } from "@/lib/status-maps";
import { getProjectById, getCommitteeById, getMemberById } from "@/data";

const labels = {
  keyFacts: { ar: "بيانات المشروع الأساسية", en: "Key facts" },
  committee: { ar: "اللجنة المسؤولة", en: "Committee" },
  owner: { ar: "مالك المشروع", en: "Project owner" },
  timeline: { ar: "الفترة الزمنية", en: "Timeline" },
  description: { ar: "وصف المشروع", en: "Project description" },
  budget: { ar: "الميزانية", en: "Budget" },
  allocated: { ar: "المخصصة", en: "Allocated" },
  spent: { ar: "المنفقة", en: "Spent" },
  spentRatio: { ar: "نسبة الإنفاق", en: "Spend ratio" },
  team: { ar: "فريق العمل", en: "Project team" },
  tags: { ar: "الوسوم", en: "Tags" },
};

export default async function ProjectOverviewPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const project = getProjectById(id);
  if (!project) notFound();

  const tCommon = await getTranslations("common");

  const status = workStatusInfo(project.status);
  const priority = priorityInfo(project.priority);
  const committee = getCommitteeById(project.committeeId);
  const owner = getMemberById(project.ownerId);
  const team = project.teamIds
    .map((memberId) => getMemberById(memberId))
    .filter(Boolean) as NonNullable<ReturnType<typeof getMemberById>>[];

  const spendRatio = project.budgetAllocated > 0
    ? Math.round((project.budgetSpent / project.budgetAllocated) * 100)
    : 0;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={pick(locale, project.title)} description={pick(locale, project.summary)} />
      <ProjectSubNav projectId={project.id} />

      {/* Key facts */}
      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, labels.keyFacts)}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-muted-foreground">{tCommon("status")}</span>
              <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-muted-foreground">{tCommon("priority")}</span>
              <StatusBadge tone={priority.tone} label={locale === "ar" ? priority.ar : priority.en} showIcon={false} />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-muted-foreground">{pick(locale, labels.committee)}</span>
              <span className="text-sm font-medium text-foreground">
                {committee ? pick(locale, committee.name) : "—"}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-muted-foreground">{pick(locale, labels.owner)}</span>
              <span className="text-sm font-medium text-foreground">{owner ? pick(locale, owner.name) : "—"}</span>
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-2">
              <span className="text-xs text-muted-foreground">{pick(locale, labels.timeline)}</span>
              <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                <DynamicIcon name="Calendar" className="size-4 text-muted-foreground" />
                {formatDate(locale, project.startDate)} — {formatDate(locale, project.endDate)}
              </span>
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-2">
              <span className="text-xs text-muted-foreground">{tCommon("progress")}</span>
              <ProgressWithLabel value={project.progress} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, labels.description)}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-7 text-muted-foreground">{pick(locale, project.description)}</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Budget */}
        <Card>
          <CardHeader>
            <CardTitle>{pick(locale, labels.budget)}</CardTitle>
            <CardDescription>{pick(locale, labels.spentRatio)}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">{pick(locale, labels.allocated)}</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  {formatCurrency(locale, project.budgetAllocated, project.currency)}
                </span>
              </div>
              <div className="flex flex-col gap-1 text-end">
                <span className="text-xs text-muted-foreground">{pick(locale, labels.spent)}</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  {formatCurrency(locale, project.budgetSpent, project.currency)}
                </span>
              </div>
            </div>
            <ProgressWithLabel value={spendRatio} label={pick(locale, labels.spentRatio)} />
          </CardContent>
        </Card>

        {/* Team */}
        <Card>
          <CardHeader>
            <CardTitle>{pick(locale, labels.team)}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <AvatarStack
              size="md"
              max={8}
              people={team.map((m) => ({ id: m.id, name: pick(locale, m.name), avatarUrl: m.avatarUrl }))}
            />
            <div className="flex flex-col gap-2">
              {team.map((m) => (
                <div key={m.id} className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{pick(locale, m.name)}</span>
                  <span className="text-xs text-muted-foreground">{pick(locale, m.role)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tags */}
      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, labels.tags)}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
