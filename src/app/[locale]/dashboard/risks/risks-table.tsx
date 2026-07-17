"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { pick, formatShortDate } from "@/lib/localized";
import { riskSeverityInfo, riskStatusInfo } from "@/lib/status-maps";
import { getMemberById } from "@/data";
import type { Risk, RiskCategory } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن خطر...", en: "Search risks..." },
  columnTitle: { ar: "الخطر", en: "Risk" },
  columnCategory: { ar: "الفئة", en: "Category" },
  columnScore: { ar: "الاحتمالية × التأثير", en: "Probability × Impact" },
  columnSeverity: { ar: "شدة الخطر", en: "Severity" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnOwner: { ar: "المالك", en: "Owner" },
  columnReviewDate: { ar: "تاريخ المراجعة", en: "Review Date" },
};

const categoryLabels: Record<RiskCategory, { ar: string; en: string }> = {
  operational: { ar: "تشغيلية", en: "Operational" },
  financial: { ar: "مالية", en: "Financial" },
  reputational: { ar: "سمعة", en: "Reputational" },
  compliance: { ar: "امتثال", en: "Compliance" },
  strategic: { ar: "استراتيجية", en: "Strategic" },
};

interface RisksTableProps {
  risks: Risk[];
  locale: string;
}

export function RisksTable({ risks, locale }: RisksTableProps) {
  const columns: ColumnDef<Risk>[] = [
    {
      id: "title",
      header: pick(locale, copy.columnTitle),
      accessorFn: (row) => pick(locale, row.title),
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{pick(locale, row.original.title)}</span>
      ),
    },
    {
      id: "category",
      header: pick(locale, copy.columnCategory),
      accessorFn: (row) => pick(locale, categoryLabels[row.category]),
      cell: ({ row }) => (
        <StatusBadge tone="neutral" label={pick(locale, categoryLabels[row.original.category])} showIcon={false} />
      ),
    },
    {
      id: "score",
      header: pick(locale, copy.columnScore),
      accessorFn: (row) => row.probability * row.impact,
      cell: ({ row }) => (
        <span className="font-mono text-sm tabular-nums text-foreground">
          {row.original.probability} × {row.original.impact} = {row.original.probability * row.original.impact}
        </span>
      ),
    },
    {
      accessorKey: "severity",
      header: pick(locale, copy.columnSeverity),
      cell: ({ row }) => {
        const severity = riskSeverityInfo(row.original.severity);
        return <StatusBadge tone={severity.tone} label={locale === "ar" ? severity.ar : severity.en} />;
      },
    },
    {
      accessorKey: "status",
      header: pick(locale, copy.columnStatus),
      cell: ({ row }) => {
        const status = riskStatusInfo(row.original.status);
        return <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} showIcon={false} />;
      },
    },
    {
      id: "owner",
      header: pick(locale, copy.columnOwner),
      accessorFn: (row) => {
        const owner = getMemberById(row.ownerId);
        return owner ? pick(locale, owner.name) : "";
      },
      cell: ({ row }) => {
        const owner = getMemberById(row.original.ownerId);
        return <span className="text-sm text-foreground">{owner ? pick(locale, owner.name) : "—"}</span>;
      },
    },
    {
      accessorKey: "reviewDate",
      header: pick(locale, copy.columnReviewDate),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{formatShortDate(locale, row.original.reviewDate)}</span>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={risks}
      searchPlaceholder={pick(locale, copy.searchPlaceholder)}
      pageSize={10}
    />
  );
}
