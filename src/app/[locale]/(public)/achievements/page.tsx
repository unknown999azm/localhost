import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/shared/page-hero";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { pick, formatDate } from "@/lib/localized";
import { achievements } from "@/data";
import type { AchievementCategory, LocalizedText } from "@/types";

const heroImage = "";

const pageCopy = {
  title: { ar: "الإنجازات والتكريمات", en: "Achievements & Awards" },
  description: {
    ar: "سجل موثّق بأبرز الجوائز والاعتمادات والمحطات التي حققها نادي عزم منذ تأسيسه، تعكس التزامه بالتشغيل المؤسسي والتميز المستمر.",
    en: "A documented record of the awards, certifications, and milestones Azm Club has achieved since its founding — reflecting its commitment to institutional operations and continuous excellence.",
  },
  statTotal: { ar: "إجمالي الإنجازات", en: "Total Achievements" },
};

const categoryInfo: Record<AchievementCategory, { tone: StatusTone; label: LocalizedText; icon: string }> = {
  award: { tone: "good", label: { ar: "جائزة", en: "Award" }, icon: "Trophy" },
  certification: { tone: "info", label: { ar: "اعتماد", en: "Certification" }, icon: "BadgeCheck" },
  milestone: { tone: "neutral", label: { ar: "إنجاز", en: "Milestone" }, icon: "Flag" },
  ranking: { tone: "warning", label: { ar: "تصنيف", en: "Ranking" }, icon: "Medal" },
};

const categoryOrder: AchievementCategory[] = ["award", "certification", "milestone", "ranking"];

export default async function AchievementsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const sortedAchievements = [...achievements].sort((a, b) => (a.date < b.date ? 1 : -1));

  const categoryCounts = categoryOrder.map((category) => ({
    category,
    count: achievements.filter((a) => a.category === category).length,
  }));

  return (
    <>
      <PageHero
        title={pick(locale, pageCopy.title)}
        description={pick(locale, pageCopy.description)}
        image={heroImage}
      />
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <RevealGroup stagger={70}>
            <StatCard
              label={pick(locale, pageCopy.statTotal)}
              value={String(achievements.length)}
              icon="Sparkles"
            />
            {categoryCounts.map(({ category, count }) => (
              <StatCard
                key={category}
                label={pick(locale, categoryInfo[category].label)}
                value={String(count)}
                icon={categoryInfo[category].icon}
              />
            ))}
          </RevealGroup>
        </div>

        {/* Timeline */}
        <ol className="relative flex flex-col gap-10 border-s-2 border-border ps-6 sm:ps-8">
          {sortedAchievements.map((achievement, index) => {
            const info = categoryInfo[achievement.category];
            return (
              <li key={achievement.id} className="relative">
                <span className="absolute -start-[calc(1.5rem+7px)] top-1 flex size-4 items-center justify-center rounded-full border-2 border-gold-600 bg-background sm:-start-[calc(2rem+7px)] dark:border-gold-400">
                  <span className="size-1.5 rounded-full bg-gold-600 dark:bg-gold-400" />
                </span>
                <Reveal delay={Math.min(index, 8) * 60} className="flex flex-col gap-3 rounded-lg bg-card p-5 shadow-xs">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:text-gold-400">
                      <DynamicIcon name={achievement.icon} className="size-5" />
                    </span>
                    <div className="flex flex-1 flex-wrap items-center gap-2">
                      <StatusBadge tone={info.tone} label={pick(locale, info.label)} showIcon={false} />
                      <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
                        {formatDate(locale, achievement.date)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-semibold text-foreground">{pick(locale, achievement.title)}</h3>
                    <p className="text-sm leading-6 text-muted-foreground">{pick(locale, achievement.description)}</p>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">{pick(locale, achievement.issuer)}</span>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
