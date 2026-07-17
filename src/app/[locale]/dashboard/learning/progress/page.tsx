import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { pick } from "@/lib/localized";
import { learningProgress, courses, onboardingSteps, getMemberById } from "@/data";
import { ProgressTable, type ProgressRow } from "./progress-table";

const copy = {
  eyebrow: { ar: "تطوير الكفاءات", en: "Talent Development" },
  title: { ar: "تقدّم التعلّم", en: "Learning Progress" },
  description: {
    ar: "نظرة شاملة على تقدّم جميع الأعضاء في الدورات التدريبية وخطوات برنامج التأهيل.",
    en: "A consolidated view of every member's progress across courses and onboarding steps.",
  },
};

export default async function LearningProgressPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const rows: ProgressRow[] = learningProgress.map((progress) => {
    const member = getMemberById(progress.memberId);
    let itemLabel = "";
    let itemKind: "course" | "onboarding" = "course";
    if (progress.courseId) {
      const course = courses.find((c) => c.id === progress.courseId);
      itemLabel = course ? pick(locale, course.title) : "";
      itemKind = "course";
    } else if (progress.onboardingStepId) {
      const step = onboardingSteps.find((s) => s.id === progress.onboardingStepId);
      itemLabel = step ? pick(locale, step.title) : "";
      itemKind = "onboarding";
    }
    return { progress, member, itemLabel, itemKind };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
        actions={
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
            <DynamicIcon name="TrendingUp" className="size-5" />
          </span>
        }
      />

      <ProgressTable rows={rows} locale={locale} />
    </div>
  );
}
