import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { StatCard } from "@/components/shared/stat-card";
import { EmptyState } from "@/components/shared/empty-state";
import { ProjectCard } from "@/components/public/project-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import { getCommitteeBySlug, getMemberById, projects } from "@/data";

const copy = {
  back: { ar: "اللجان", en: "Committees" },
  mandateLabel: { ar: "التفويض", en: "Mandate" },
  performanceScore: { ar: "درجة الأداء", en: "Performance Score" },
  activeProjects: { ar: "المشاريع النشطة", en: "Active Projects" },
  completedProjects: { ar: "المشاريع المكتملة", en: "Completed Projects" },
  committeeLead: { ar: "رئيس اللجنة", en: "Committee Lead" },
  membersTitle: { ar: "أعضاء اللجنة", en: "Committee Members" },
  goalsTitle: { ar: "أهداف اللجنة", en: "Committee Goals" },
  relatedProjects: { ar: "مشاريع اللجنة", en: "Committee Projects" },
  noProjects: { ar: "لا توجد مشاريع حالياً", en: "No projects yet" },
  noProjectsDesc: {
    ar: "لم تُسند أي مشاريع لهذه اللجنة حتى الآن.",
    en: "No projects have been assigned to this committee yet.",
  },
  establishedSince: { ar: "تأسست في", en: "Established" },
};

export default async function CommitteeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const committee = getCommitteeBySlug(slug);
  if (!committee) {
    notFound();
  }

  const tCommon = await getTranslations("common");
  const lead = getMemberById(committee.leadId);
  const members = committee.memberIds
    .map((id) => getMemberById(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const relatedProjects = projects.filter((p) => p.committeeId === committee.id);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-900">
        <div className="absolute inset-0">
          <ImageOrPlaceholder
            src={committee.coverImage}
            alt={pick(locale, committee.name)}
            fill
            priority
            icon="Layers"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/85 to-brand-900/55" />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-4 py-16 sm:px-6 lg:px-8">
          <Link
            href="/committees"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-brand-100/80 transition-colors hover:text-white"
          >
            <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-180" />
            {pick(locale, copy.back)}
          </Link>
          <div className="flex items-center gap-4">
            <span
              className="flex size-14 shrink-0 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: `var(--chart-${committee.chartSlot})` }}
            >
              <DynamicIcon name={committee.icon} className="size-7" />
            </span>
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {pick(locale, committee.name)}
              </h1>
              <span className="text-sm text-brand-100/70">
                {pick(locale, copy.establishedSince)} {new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-US", { year: "numeric", month: "long" }).format(new Date(committee.establishedDate))}
              </span>
            </div>
          </div>
          <p className="max-w-3xl text-base leading-7 text-brand-100/85 sm:text-lg">
            {pick(locale, committee.description)}
          </p>
        </div>
      </section>

      {/* Mandate callout */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="flex gap-4 rounded-lg bg-gold-50/60 p-6 dark:bg-gold-500/[0.06]">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-gold-500/15 text-gold-600 dark:text-gold-400">
            <DynamicIcon name="Compass" className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-gold-600 dark:text-gold-400">
              {pick(locale, copy.mandateLabel)}
            </span>
            <p className="text-sm leading-7 text-foreground sm:text-base">{pick(locale, committee.mandate)}</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            label={pick(locale, copy.performanceScore)}
            value={`${committee.performanceScore}%`}
            icon="Gauge"
          />
          <StatCard
            label={pick(locale, copy.activeProjects)}
            value={String(committee.activeProjects)}
            icon="Activity"
          />
          <StatCard
            label={pick(locale, copy.completedProjects)}
            value={String(committee.completedProjects)}
            icon="CircleCheck"
          />
        </div>
      </section>

      {/* Lead + Goals */}
      <section className="bg-secondary/40 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-4">
            <SectionHeading title={pick(locale, copy.committeeLead)} />
            {lead ? (
              <div className="flex flex-col gap-4 rounded-lg bg-card p-6 shadow-xs sm:flex-row sm:items-center">
                <Avatar className="size-20 shrink-0">
                  <AvatarImage src={lead.avatarUrl} alt={pick(locale, lead.name)} />
                  <AvatarFallback className="text-lg">{pick(locale, lead.name).slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-semibold text-foreground">{pick(locale, lead.name)}</h3>
                  <span className="text-sm font-medium text-gold-600 dark:text-gold-400">{pick(locale, lead.role)}</span>
                  <p className="text-sm leading-6 text-muted-foreground">{pick(locale, lead.bio)}</p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col gap-4">
            <SectionHeading title={pick(locale, copy.goalsTitle)} />
            <ul className="flex flex-col gap-3 rounded-lg bg-card p-6 shadow-xs">
              {committee.goals.map((goal, index) => (
                <li key={index}>
                  <Reveal delay={index * 80} className="flex items-start gap-3 text-sm leading-6 text-foreground">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-status-good/10 text-status-good">
                      <DynamicIcon name="Check" className="size-3.5" />
                    </span>
                    {pick(locale, goal)}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Members */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title={pick(locale, copy.membersTitle)}
          description={`${members.length} ${tCommon("members")}`}
          className="mb-8"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RevealGroup stagger={70}>
            {members.map((member) => (
              <div
                key={member.id}
                className="flex flex-col items-center gap-3 rounded-lg bg-card p-6 text-center shadow-xs"
              >
                <Avatar className="size-16">
                  <AvatarImage src={member.avatarUrl} alt={pick(locale, member.name)} />
                  <AvatarFallback>{pick(locale, member.name).slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1">
                  <h4 className="text-sm font-semibold text-foreground">{pick(locale, member.name)}</h4>
                  <span className="text-xs text-muted-foreground">{pick(locale, member.role)}</span>
                </div>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Related projects */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={pick(locale, copy.relatedProjects)}
            actions={
              <Button variant="outline" render={<Link href="/projects" />}>
                {tCommon("viewAll")}
              </Button>
            }
            className="mb-8"
          />
          {relatedProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <RevealGroup stagger={80}>
                {relatedProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </RevealGroup>
            </div>
          ) : (
            <EmptyState
              icon="FolderOpen"
              title={pick(locale, copy.noProjects)}
              description={pick(locale, copy.noProjectsDesc)}
            />
          )}
        </div>
      </section>
    </div>
  );
}
