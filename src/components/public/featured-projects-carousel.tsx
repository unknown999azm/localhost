"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/types";
import { pick, formatDate } from "@/lib/localized";
import { getCommitteeById } from "@/data";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { AvatarStack } from "@/components/shared/avatar-stack";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { getMemberById } from "@/data";

export function FeaturedProjectsCarousel({ projects }: { projects: Project[] }) {
  const locale = useLocale();
  const t = useTranslations("common");
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(420, el.clientWidth * 0.85) * direction * (locale === "ar" ? -1 : 1);
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="mb-6 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label={t("previous")}
          className="flex size-9 items-center justify-center rounded-full text-foreground transition-all hover:bg-accent active:scale-90"
        >
          <DynamicIcon name="ArrowRight" className="size-4 rtl:rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label={t("next")}
          className="flex size-9 items-center justify-center rounded-full text-foreground transition-all hover:bg-accent active:scale-90"
        >
          <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-180" />
        </button>
      </div>

      <div ref={scrollerRef} className="hide-scrollbar flex gap-6 overflow-x-auto pb-2">
        {projects.map((project) => {
          const committee = getCommitteeById(project.committeeId);
          const team = project.teamIds.map((id) => getMemberById(id)).filter(Boolean) as NonNullable<
            ReturnType<typeof getMemberById>
          >[];
          return (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="glass-card group min-w-[300px] shrink-0 overflow-hidden rounded-xl sm:min-w-[380px]"
            >
              <div className="h-52 overflow-hidden">
                <ImageOrPlaceholder
                  src={project.coverImage}
                  alt={pick(locale, project.title)}
                  fill
                  icon="FolderKanban"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="380px"
                />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <div className="flex items-center gap-2">
                  {committee && (
                    <span className="rounded bg-gold-500/10 px-2 py-1 text-[10px] font-medium uppercase text-gold-600 dark:text-gold-400">
                      {pick(locale, committee.shortName)}
                    </span>
                  )}
                  <span className="font-mono text-xs text-muted-foreground">{formatDate(locale, project.startDate)}</span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{pick(locale, project.title)}</h3>
                <p className="line-clamp-2 text-sm text-muted-foreground">{pick(locale, project.summary)}</p>
                <hr className="my-1 border-border" />
                <div className="flex items-center justify-between">
                  <AvatarStack
                    people={team.map((m) => ({ id: m.id, name: pick(locale, m.name), avatarUrl: m.avatarUrl }))}
                  />
                  <DynamicIcon
                    name="ArrowLeft"
                    className="size-4 text-gold-500 transition-transform rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  />
                </div>
                <ProgressWithLabel value={project.progress} label={t("progress")} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
