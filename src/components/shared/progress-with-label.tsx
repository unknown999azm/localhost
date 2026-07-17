import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface ProgressWithLabelProps {
  value: number;
  label?: string;
  className?: string;
  barClassName?: string;
}

export function ProgressWithLabel({ value, label, className, barClassName }: ProgressWithLabelProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-medium tabular-nums text-foreground">{value}%</span>
      </div>
      <Progress value={value} className={cn("h-1.5", barClassName)} />
    </div>
  );
}
