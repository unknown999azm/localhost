import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { pick } from "@/lib/localized";
import { committees, getMemberById } from "@/data";

const copy = {
  eyebrow: { ar: "الحوكمة والهيكل التنظيمي", en: "Governance & Team Structure" },
  title: { ar: "اللجان", en: "Committees" },
  description: {
    ar: "نظرة شاملة على جميع لجان النادي السبع مع قادتها وأعضائها ومشاريعها ومؤشرات أدائها.",
    en: "A full overview of the club's seven committees with their leads, members, projects, and performance indicators.",
  },
  lead: { ar: "قائد اللجنة", en: "Committee Lead" },
  members: { ar: "الأعضاء", en: "Members" },
  activeProjects: { ar: "مشاريع نشطة", en: "Active Projects" },
  completedProjects: { ar: "مشاريع مكتملة", en: "Completed" },
  performance: { ar: "الأداء", en: "Performance" },
};

export default async function DashboardCommitteesPage({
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {committees.map((committee) => {
          const lead = getMemberById(committee.leadId);
          return (
            <Link
              key={committee.id}
              href={`/dashboard/committees/${committee.id}`}
              className="group flex flex-col gap-4 rounded-lg bg-card p-5 shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex size-11 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: `var(--chart-${committee.chartSlot})` }}
                >
                  <DynamicIcon name={committee.icon} className="size-5.5" />
                </span>
                <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <DynamicIcon name="Users" className="size-3.5" />
                  {committee.memberIds.length} {pick(locale, copy.members)}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-foreground group-hover:text-gold-600 dark:group-hover:text-gold-400">
                  {pick(locale, committee.name)}
                </h3>
                <p className="line-clamp-2 text-sm text-muted-foreground">{pick(locale, committee.description)}</p>
              </div>

              {lead && (
                <div className="flex items-center gap-2.5 rounded-md bg-secondary/50 p-2.5">
                  <Avatar className="size-8">
                    <AvatarImage src={lead.avatarUrl} alt={pick(locale, lead.name)} />
                    <AvatarFallback className="text-[10px]">{pick(locale, lead.name).slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">{pick(locale, lead.name)}</span>
                    <span className="text-xs text-muted-foreground">{pick(locale, copy.lead)}</span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <div className="flex flex-col gap-0.5 rounded-md py-2">
                  <span className="font-mono text-base font-semibold tabular-nums text-foreground">
                    {committee.activeProjects}
                  </span>
                  <span className="text-muted-foreground">{pick(locale, copy.activeProjects)}</span>
                </div>
                <div className="flex flex-col gap-0.5 rounded-md py-2">
                  <span className="font-mono text-base font-semibold tabular-nums text-foreground">
                    {committee.completedProjects}
                  </span>
                  <span className="text-muted-foreground">{pick(locale, copy.completedProjects)}</span>
                </div>
              </div>

              <ProgressWithLabel
                value={committee.performanceScore}
                label={pick(locale, copy.performance)}
                className="mt-auto"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
