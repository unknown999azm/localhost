"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { DynamicIcon } from "@/components/shared/dynamic-icon";

interface ProjectSubNavProps {
  projectId: string;
}

const tabs = [
  { key: "overview", icon: "LayoutDashboard", segment: "" },
  { key: "stages", icon: "Milestone", segment: "stages" },
  { key: "tasks", icon: "ListChecks", segment: "tasks" },
  { key: "progress", icon: "TrendingUp", segment: "progress" },
];

const labels: Record<string, { ar: string; en: string }> = {
  overview: { ar: "نظرة عامة", en: "Overview" },
  stages: { ar: "مراحل المشروع", en: "Stages" },
  tasks: { ar: "توزيع المهام", en: "Tasks" },
  progress: { ar: "نسب الإنجاز", en: "Progress" },
};

export function ProjectSubNav({ projectId }: ProjectSubNavProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const base = `/dashboard/projects/${projectId}`;

  return (
    <div className="flex items-center gap-1 overflow-x-auto border-b border-border">
      {tabs.map((tab) => {
        const href = tab.segment ? `${base}/${tab.segment}` : base;
        const active = pathname === href;
        return (
          <Link
            key={tab.key}
            href={href}
            className={cn(
              "nav-shine flex shrink-0 items-center gap-1.5 border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
              active && "border-primary text-foreground",
            )}
          >
            <DynamicIcon name={tab.icon} className="size-4" />
            {locale === "ar" ? labels[tab.key].ar : labels[tab.key].en}
          </Link>
        );
      })}
    </div>
  );
}
