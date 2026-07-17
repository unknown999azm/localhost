import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { pick } from "@/lib/localized";
import { members, onboardingSteps, learningProgress } from "@/data";
import { OnboardingTable, type OnboardingRow } from "./onboarding-table";

const copy = {
  eyebrow: { ar: "تطوير الكفاءات", en: "Talent Development" },
  title: { ar: "برنامج التأهيل", en: "Onboarding Program" },
  description: {
    ar: "المسار المعتمد لتأهيل الأعضاء الجدد، ومتابعة تقدّم كل عضو ضمن خطوات البرنامج.",
    en: "The approved onboarding path for new members, and progress tracking for each member across the program's steps.",
  },
  stepDuration: { ar: "أيام", en: "days" },
  required: { ar: "إلزامية", en: "Required" },
  optional: { ar: "اختيارية", en: "Optional" },
  tableTitle: { ar: "الأعضاء قيد التأهيل", en: "Members Currently Onboarding" },
  tableDescription: {
    ar: "الأعضاء الذين انضموا حديثًا وتقدّمهم ضمن خطوات برنامج التأهيل.",
    en: "Recently joined members and their progress through the onboarding steps.",
  },
};

export default async function LearningOnboardingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const orderedSteps = [...onboardingSteps].sort((a, b) => a.order - b.order);

  const onboardingMembers = members.filter((m) => m.status === "onboarding");
  const rows: OnboardingRow[] = onboardingMembers
    .map((member) => {
      const progress = learningProgress.find(
        (lp) => lp.memberId === member.id && lp.onboardingStepId !== null,
      );
      if (!progress) return null;
      const step = onboardingSteps.find((s) => s.id === progress.onboardingStepId);
      return { member, progress, step };
    })
    .filter((row): row is OnboardingRow => row !== null);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
        actions={
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
            <DynamicIcon name="GraduationCap" className="size-5" />
          </span>
        }
      />

      <div className="relative flex flex-col gap-6 ps-2">
        {orderedSteps.map((step, index) => (
          <div key={step.id} className="relative flex gap-4 ps-10">
            <div className="absolute start-0 top-0 flex flex-col items-center">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-gold-500 bg-background text-sm font-semibold text-gold-600 dark:text-gold-400">
                {step.order}
              </span>
              {index < orderedSteps.length - 1 && (
                <span className="mt-1 h-full w-px flex-1 bg-border" style={{ minHeight: "2.5rem" }} />
              )}
            </div>
            <Card className="flex-1">
              <CardHeader className="flex flex-row items-start justify-between gap-3">
                <div>
                  <CardTitle>{pick(locale, step.title)}</CardTitle>
                  <CardDescription>{pick(locale, step.description)}</CardDescription>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <Badge variant={step.required ? "default" : "outline"} className="font-normal">
                    {step.required ? pick(locale, copy.required) : pick(locale, copy.optional)}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <DynamicIcon name="Clock" className="size-3.5" />
                    {step.durationDays} {pick(locale, copy.stepDuration)}
                  </span>
                </div>
              </CardHeader>
            </Card>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, copy.tableTitle)}</CardTitle>
          <CardDescription>{pick(locale, copy.tableDescription)}</CardDescription>
        </CardHeader>
        <CardContent>
          <OnboardingTable rows={rows} locale={locale} />
        </CardContent>
      </Card>
    </div>
  );
}
