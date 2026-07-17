"use client";

import { Cell, Pie, PieChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, type ChartConfig } from "@/components/ui/chart";

export interface DonutDatum {
  key: string;
  label: string;
  value: number;
  color: string;
}

interface SimpleDonutChartProps {
  data: DonutDatum[];
  className?: string;
}

export function SimpleDonutChart({ data, className }: SimpleDonutChartProps) {
  const config: ChartConfig = Object.fromEntries(
    data.map((d) => [d.key, { label: d.label, color: d.color }]),
  );

  return (
    <ChartContainer config={config} className={className}>
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Pie data={data} dataKey="value" nameKey="label" innerRadius={52} outerRadius={78} paddingAngle={2} strokeWidth={2}>
          {data.map((d) => (
            <Cell key={d.key} fill={d.color} stroke="var(--card)" />
          ))}
        </Pie>
        <ChartLegend content={<ChartLegendContent nameKey="label" />} verticalAlign="bottom" />
      </PieChart>
    </ChartContainer>
  );
}
