import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { pick } from "@/lib/localized";
import { projects } from "@/data";
import { ProjectsTable } from "./projects-table";

const copy = {
  eyebrow: { ar: "إدارة المشاريع", en: "Project Management" },
  title: { ar: "المشاريع", en: "Projects" },
  description: {
    ar: "قائمة بجميع مشاريع النادي مع حالتها وأولويتها ونسبة إنجازها والميزانية المخصصة لها.",
    en: "A list of all club projects with their status, priority, progress, and allocated budget.",
  },
  newProject: { ar: "مشروع جديد", en: "New Project" },
};

export default async function DashboardProjectsPage({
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
          <Button>
            <DynamicIcon name="Plus" />
            {pick(locale, copy.newProject)}
          </Button>
        }
      />

      <ProjectsTable projects={projects} locale={locale} />
    </div>
  );
}
