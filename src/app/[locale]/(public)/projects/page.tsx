import { getTranslations, setRequestLocale } from "next-intl/server";
import type { WorkStatus } from "@/types";
import { PageHero } from "@/components/shared/page-hero";
import { EmptyState } from "@/components/shared/empty-state";
import { ProjectCard } from "@/components/public/project-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RevealGroup } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import { workStatusInfo } from "@/lib/status-maps";
import { projects } from "@/data";

const filters: { key: string; status?: WorkStatus }[] = [
  { key: "all" },
  { key: "planning", status: "planning" },
  { key: "in-progress", status: "in-progress" },
  { key: "at-risk", status: "at-risk" },
  { key: "on-hold", status: "on-hold" },
  { key: "completed", status: "completed" },
];

const pageIntro = {
  title: { ar: "مشاريع النادي", en: "Club Projects" },
  description: {
    ar: "استعرض جميع المبادرات والمشاريع التي تديرها لجان النادي، مع إمكانية التصفية حسب حالة التنفيذ.",
    en: "Browse every initiative and project run by the club's committees, with filtering by execution status.",
  },
};

const emptyState = {
  title: { ar: "لا توجد مشاريع مطابقة", en: "No matching projects" },
  description: {
    ar: "لا توجد مشاريع بهذه الحالة حاليًا. جرّب تصفية مختلفة.",
    en: "There are currently no projects with this status. Try a different filter.",
  },
};

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tCommon = await getTranslations("common");
  const heroImage = "";

  return (
    <div className="flex flex-col">
      <PageHero title={pick(locale, pageIntro.title)} description={pick(locale, pageIntro.description)} image={heroImage} />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8">
        <Tabs defaultValue="all">
          <TabsList className="h-auto flex-wrap gap-1 bg-muted p-1">
            {filters.map((filter) => (
              <TabsTrigger key={filter.key} value={filter.key} className="px-3 py-1.5">
                {filter.status ? (locale === "ar" ? workStatusInfo(filter.status).ar : workStatusInfo(filter.status).en) : tCommon("all")}
              </TabsTrigger>
            ))}
          </TabsList>

          {filters.map((filter) => {
            const filteredProjects = filter.status ? projects.filter((p) => p.status === filter.status) : projects;

            return (
              <TabsContent key={filter.key} value={filter.key} className="mt-6">
                {filteredProjects.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <RevealGroup stagger={80}>
                      {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </RevealGroup>
                  </div>
                ) : (
                  <EmptyState
                    icon="FolderSearch"
                    title={pick(locale, emptyState.title)}
                    description={pick(locale, emptyState.description)}
                  />
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </div>
  );
}
