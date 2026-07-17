import { cn } from "@/lib/utils";
import { DynamicIcon } from "./dynamic-icon";
import type { TrendDirection } from "@/types";

interface StatCardProps {
  label: string;
  value: string;
  icon?: string;
  trend?: TrendDirection;
  changeLabel?: string;
  className?: string;
}

const trendStyles: Record<TrendDirection, string> = {
  up: "text-status-good",
  down: "text-status-critical",
  flat: "text-muted-foreground",
};

const trendIcon: Record<TrendDirection, string> = {
  up: "TrendingUp",
  down: "TrendingDown",
  flat: "Minus",
};

export function StatCard({ label, value, icon, trend, changeLabel, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "shine-hover flex flex-col gap-3 rounded-lg bg-card p-5 shadow-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        {icon && (
          <span className="flex size-8 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
            <DynamicIcon name={icon} className="size-4" />
          </span>
        )}
      </div>
      <div className="flex items-end justify-between gap-2">
        <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">{value}</span>
        {trend && changeLabel && (
          <span className={cn("flex items-center gap-1 text-xs font-medium tabular-nums", trendStyles[trend])}>
            <DynamicIcon name={trendIcon[trend]} className="size-3.5" />
            {changeLabel}
          </span>
        )}
      </div>
    </div>
  );
}
