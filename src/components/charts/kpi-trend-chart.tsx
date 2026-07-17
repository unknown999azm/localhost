"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import type { HistoryPoint } from "@/types";

interface KpiTrendChartProps {
  data: HistoryPoint[];
  label: string;
  color?: string;
  className?: string;
}

export function KpiTrendChart({ data, label, color = "var(--chart-1)", className }: KpiTrendChartProps) {
  const config: ChartConfig = {
    value: { label, color },
  };

  return (
    <ChartContainer config={config} className={className}>
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
        <defs>
          <linearGradient id="kpiFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.35} />
            <stop offset="95%" stopColor={color} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="period" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} />
        <YAxis hide />
        <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
        <Area
          dataKey="value"
          type="monotone"
          stroke={color}
          strokeWidth={2}
          fill="url(#kpiFill)"
        />
      </AreaChart>
    </ChartContainer>
  );
}
