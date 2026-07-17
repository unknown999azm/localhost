import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { Badge } from "@/components/ui/badge";
import { pick } from "@/lib/localized";
import { courses } from "@/data";
import type { CourseLevel } from "@/types";

const copy = {
  eyebrow: { ar: "تطوير الكفاءات", en: "Talent Development" },
  title: { ar: "الدورات التدريبية", en: "Courses" },
  description: {
    ar: "المكتبة التدريبية الداخلية للنادي، تشمل دورات الحوكمة وإدارة المشاريع والمهارات القيادية والتسويقية.",
    en: "The club's internal training library, covering governance, project management, leadership, and marketing skills.",
  },
  hours: { ar: "ساعة", en: "hrs" },
  enrolled: { ar: "مسجّل", en: "enrolled" },
  modules: { ar: "وحدة", en: "modules" },
};

const levelInfo: Record<CourseLevel, { ar: string; en: string; className: string }> = {
  beginner: {
    ar: "مبتدئ",
    en: "Beginner",
    className: "bg-status-good/10 text-status-good border-status-good/25",
  },
  intermediate: {
    ar: "متوسط",
    en: "Intermediate",
    className: "bg-status-warning/15 text-amber-800 dark:text-status-warning border-status-warning/30",
  },
  advanced: {
    ar: "متقدم",
    en: "Advanced",
    className: "bg-status-critical/10 text-status-critical border-status-critical/25",
  },
};

export default async function LearningCoursesPage({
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
        actions={
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
            <DynamicIcon name="BookOpen" className="size-5" />
          </span>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const level = levelInfo[course.level];
          return (
            <div
              key={course.id}
              className="flex flex-col overflow-hidden rounded-lg bg-card shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                <ImageOrPlaceholder
                  src={course.coverImage}
                  alt={pick(locale, course.title)}
                  fill
                  icon="GraduationCap"
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <span
                  className={`absolute end-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${level.className}`}
                >
                  {locale === "ar" ? level.ar : level.en}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <Badge variant="secondary" className="w-fit font-normal">
                  {pick(locale, course.category)}
                </Badge>
                <h3 className="line-clamp-2 font-semibold text-foreground">{pick(locale, course.title)}</h3>
                <p className="text-xs text-muted-foreground">{pick(locale, course.instructor)}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <DynamicIcon name="Clock" className="size-3.5" />
                    {course.durationHours} {pick(locale, copy.hours)}
                  </span>
                  <span className="flex items-center gap-1">
                    <DynamicIcon name="Users" className="size-3.5" />
                    {course.enrolled} {pick(locale, copy.enrolled)}
                  </span>
                  <span className="flex items-center gap-1">
                    <DynamicIcon name="Layers" className="size-3.5" />
                    {course.modules.length} {pick(locale, copy.modules)}
                  </span>
                  <span className="ms-auto flex items-center gap-1 font-medium text-foreground">
                    <DynamicIcon name="Star" className="size-3.5 fill-gold-500 text-gold-500" />
                    {course.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
