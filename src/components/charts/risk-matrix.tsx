import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { pick } from "@/lib/localized";
import type { Risk } from "@/types";

interface RiskMatrixProps {
  risks: Risk[];
  onCellSelect?: (probability: number, impact: number) => void;
}

const cellTone = (score: number) => {
  if (score >= 16) return "bg-status-critical/25 hover:bg-status-critical/35";
  if (score >= 10) return "bg-status-serious/25 hover:bg-status-serious/35";
  if (score >= 5) return "bg-status-warning/25 hover:bg-status-warning/35";
  return "bg-status-good/15 hover:bg-status-good/25";
};

export function RiskMatrix({ risks }: RiskMatrixProps) {
  const locale = useLocale();
  const impacts = [5, 4, 3, 2, 1];
  const probabilities = [1, 2, 3, 4, 5];

  return (
    <div className="flex gap-2">
      <div className="flex flex-col items-center justify-center px-1">
        <span
          className="whitespace-nowrap text-xs font-medium text-muted-foreground"
          style={{ writingMode: "vertical-rl" }}
        >
          {locale === "ar" ? "التأثير" : "Impact"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <div className="grid grid-cols-5 gap-1">
          {impacts.map((impact) =>
            probabilities.map((prob) => {
              const score = impact * prob;
              const cellRisks = risks.filter((r) => r.probability === prob && r.impact === impact);
              return (
                <div
                  key={`${impact}-${prob}`}
                  className={cn(
                    "relative flex aspect-square min-w-11 flex-col items-center justify-center gap-0.5 rounded-md text-xs font-medium transition-colors",
                    cellTone(score),
                  )}
                  title={cellRisks.map((r) => pick(locale, r.title)).join("\n")}
                >
                  <span className="font-mono tabular-nums text-foreground/70">{score}</span>
                  {cellRisks.length > 0 && (
                    <span className="flex size-4.5 items-center justify-center rounded-full bg-foreground/80 text-[10px] font-semibold text-background">
                      {cellRisks.length}
                    </span>
                  )}
                </div>
              );
            }),
          )}
        </div>
        <div className="flex justify-center pt-1 text-xs font-medium text-muted-foreground">
          {locale === "ar" ? "الاحتمالية" : "Probability"}
        </div>
      </div>
    </div>
  );
}
