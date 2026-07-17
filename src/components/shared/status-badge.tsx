import { cn } from "@/lib/utils";
import { DynamicIcon } from "./dynamic-icon";

export type StatusTone = "good" | "warning" | "serious" | "critical" | "info" | "neutral";

const toneStyles: Record<StatusTone, string> = {
  good: "bg-status-good/10 text-status-good border-status-good/25",
  warning: "bg-status-warning/15 text-amber-800 dark:text-status-warning border-status-warning/30",
  serious: "bg-status-serious/15 text-orange-800 dark:text-status-serious border-status-serious/30",
  critical: "bg-status-critical/10 text-status-critical border-status-critical/25",
  info: "bg-chart-1/10 text-chart-1 dark:text-chart-1 border-chart-1/25",
  neutral: "bg-muted text-muted-foreground border-border",
};

const toneIcon: Record<StatusTone, string> = {
  good: "CircleCheck",
  warning: "TriangleAlert",
  serious: "AlertOctagon",
  critical: "CircleAlert",
  info: "Info",
  neutral: "Circle",
};

interface StatusBadgeProps {
  tone: StatusTone;
  label: string;
  icon?: string;
  showIcon?: boolean;
  className?: string;
}

export function StatusBadge({ tone, label, icon, showIcon = true, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none whitespace-nowrap",
        toneStyles[tone],
        className,
      )}
    >
      {showIcon && <DynamicIcon name={icon ?? toneIcon[tone]} className="size-3.5 shrink-0" />}
      {label}
    </span>
  );
}
