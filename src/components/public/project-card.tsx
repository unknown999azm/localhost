import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/types";
import { pick } from "@/lib/localized";
import { workStatusInfo } from "@/lib/status-maps";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { getCommitteeById } from "@/data";

export function ProjectCard({ project }: { project: Project }) {
  const locale = useLocale();
  const t = useTranslations("common");
  const status = workStatusInfo(project.status);
  const committee = getCommitteeById(project.committeeId);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="shine-hover group flex flex-col rounded-lg bg-card shadow-xs"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <ImageOrPlaceholder
          src={project.coverImage}
          alt={pick(locale, project.title)}
          fill
          icon="FolderKanban"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(min-width: 1024px) 380px, 100vw"
        />
        <div className="absolute end-3 top-3">
          <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        {committee && (
          <span className="text-xs font-medium text-gold-600 dark:text-gold-400">
            {pick(locale, committee.shortName)}
          </span>
        )}
        <h3 className="line-clamp-2 text-base font-semibold text-foreground">{pick(locale, project.title)}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{pick(locale, project.summary)}</p>
        <div className="mt-auto pt-2">
          <ProgressWithLabel value={project.progress} label={t("progress")} />
        </div>
      </div>
    </Link>
  );
}
