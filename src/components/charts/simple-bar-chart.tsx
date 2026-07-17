"use client";

import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

export interface BarDatum {
  label: string;
  value: number;
  color?: string;
}

interface SimpleBarChartProps {
  data: BarDatum[];
  valueLabel: string;
  layout?: "horizontal" | "vertical";
  className?: string;
}

const palette = [
  "var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)",
  "var(--chart-5)", "var(--chart-6)", "var(--chart-7)", "var(--chart-8)",
];

export function SimpleBarChart({ data, valueLabel, layout = "vertical", className }: SimpleBarChartProps) {
  const config: ChartConfig = { value: { label: valueLabel } };
  const isHorizontal = layout === "horizontal";

  return (
    <ChartContainer config={config} className={className}>
      <BarChart
        data={data}
        layout={isHorizontal ? "vertical" : "horizontal"}
        margin={{ top: 8, right: 8, bottom: 0, left: isHorizontal ? 8 : 8 }}
      >
        <CartesianGrid horizontal={!isHorizontal} vertical={isHorizontal} strokeDasharray="3 3" />
        {isHorizontal ? (
          <>
            <XAxis type="number" hide />
            <YAxis dataKey="label" type="category" tickLine={false} axisLine={false} width={110} fontSize={12} />
          </>
        ) : (
          <>
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} />
            <YAxis hide />
          </>
        )}
        <ChartTooltip content={<ChartTooltipContent />} cursor={{ fill: "var(--muted)" }} />
        <Bar dataKey="value" radius={4}>
          {data.map((d, i) => (
            <Cell key={d.label} fill={d.color ?? palette[i % palette.length]} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
