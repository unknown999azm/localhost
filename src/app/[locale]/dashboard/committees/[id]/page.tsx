import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { pick, formatDate } from "@/lib/localized";
import { committees, projects, getCommitteeById, getMemberById } from "@/data";
import type { MemberStatus } from "@/types";
import { CommitteeProjectsTable } from "./committee-projects-table";

const copy = {
  eyebrow: { ar: "ملف اللجنة", en: "Committee Profile" },
  back: { ar: "جميع اللجان", en: "All Committees" },
  performanceScore: { ar: "مؤشر الأداء", en: "Performance Score" },
  activeProjects: { ar: "مشاريع نشطة", en: "Active Projects" },
  completedProjects: { ar: "مشاريع مكتملة", en: "Completed Projects" },
  membersTitle: { ar: "الأعضاء", en: "Members" },
  membersDescription: { ar: "أعضاء اللجنة الحاليون وأدوارهم وحالتهم", en: "Current committee members, their roles, and status" },
  goalsTitle: { ar: "الأهداف", en: "Goals" },
  goalsDescription: { ar: "أهداف اللجنة للدورة الحالية", en: "The committee's goals for the current term" },
  leadTitle: { ar: "قائد اللجنة", en: "Committee Lead" },
  established: { ar: "تأسست في", en: "Established" },
  projectsTitle: { ar: "مشاريع اللجنة", en: "Committee Projects" },
  projectsDescription: { ar: "جميع المشاريع المرتبطة بهذه اللجنة", en: "All projects associated with this committee" },
  noProjects: { ar: "لا توجد مشاريع لهذه اللجنة حاليًا", en: "This committee has no projects yet" },
};

function memberStatusInfo(status: MemberStatus): { tone: StatusTone; ar: string; en: string } {
  const map: Record<MemberStatus, { tone: StatusTone; ar: string; en: string }> = {
    active: { tone: "good", ar: "نشط", en: "Active" },
    onboarding: { tone: "info", ar: "قيد التأهيل", en: "Onboarding" },
    alumni: { tone: "neutral", ar: "خريج", en: "Alumnus" },
    "on-leave": { tone: "warning", ar: "في إجازة", en: "On Leave" },
  };
  return map[status];
}

export default async function DashboardCommitteeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const committee = getCommitteeById(id);
  if (!committee) {
    notFound();
  }

  const lead = getMemberById(committee.leadId);
  const memberList = committee.memberIds
    .map((memberId) => getMemberById(memberId))
    .filter(Boolean) as NonNullable<ReturnType<typeof getMemberById>>[];
  const committeeProjects = projects.filter((p) => p.committeeId === committee.id);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, committee.name)}
        description={pick(locale, committee.description)}
        actions={
          <Button variant="outline" size="sm" render={<Link href="/dashboard/committees" />}>
            <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-180" />
            {pick(locale, copy.back)}
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label={pick(locale, copy.performanceScore)}
          value={`${committee.performanceScore}%`}
          icon="Gauge"
        />
        <StatCard
          label={pick(locale, copy.activeProjects)}
          value={String(committee.activeProjects)}
          icon="FolderKanban"
        />
        <StatCard
          label={pick(locale, copy.completedProjects)}
          value={String(committee.completedProjects)}
          icon="CircleCheck"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{pick(locale, copy.membersTitle)}</CardTitle>
            <CardDescription>{pick(locale, copy.membersDescription)}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {memberList.map((member) => {
              const status = memberStatusInfo(member.status);
              return (
                <div
                  key={member.id}
                  className="flex flex-col gap-3 rounded-lg p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={member.avatarUrl} alt={pick(locale, member.name)} />
                      <AvatarFallback className="text-xs">{pick(locale, member.name).slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium text-foreground">{pick(locale, member.name)}</span>
                      <span className="text-xs text-muted-foreground">{pick(locale, member.role)}</span>
                    </div>
                  </div>
                  <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />
                </div>
              );
            })}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          {lead && (
            <Card>
              <CardHeader>
                <CardTitle>{pick(locale, copy.leadTitle)}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Avatar className="size-12">
                    <AvatarImage src={lead.avatarUrl} alt={pick(locale, lead.name)} />
                    <AvatarFallback>{pick(locale, lead.name).slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">{pick(locale, lead.name)}</span>
                    <span className="text-xs text-muted-foreground">{pick(locale, lead.role)}</span>
                  </div>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">{pick(locale, lead.bio)}</p>
                <div className="flex flex-wrap gap-1.5">
                  {lead.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="font-normal">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <DynamicIcon name="Mail" className="size-3.5" />
                    {lead.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <DynamicIcon name="CalendarDays" className="size-3.5" />
                    {pick(locale, copy.established)} {formatDate(locale, committee.establishedDate)}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>{pick(locale, copy.goalsTitle)}</CardTitle>
              <CardDescription>{pick(locale, copy.goalsDescription)}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2.5">
              {committee.goals.map((goal, index) => (
                <div key={index} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                    <DynamicIcon name="Target" className="size-3" />
                  </span>
                  <span className="text-foreground">{pick(locale, goal)}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, copy.projectsTitle)}</CardTitle>
          <CardDescription>{pick(locale, copy.projectsDescription)}</CardDescription>
        </CardHeader>
        <CardContent>
          {committeeProjects.length > 0 ? (
            <CommitteeProjectsTable projects={committeeProjects} locale={locale} />
          ) : (
            <EmptyState icon="FolderKanban" title={pick(locale, copy.noProjects)} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export function generateStaticParams() {
  return committees.map((committee) => ({ id: committee.id }));
}
