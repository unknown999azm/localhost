import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  actions?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  actions,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        align === "start" && "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-2", align === "center" && "items-center")}>
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-wide text-gold-600 dark:text-gold-400">
            {eyebrow}
          </span>
        )}
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">{title}</h2>
        {description && (
          <p className={cn("max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base")}>{description}</p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </Reveal>
  );
}
