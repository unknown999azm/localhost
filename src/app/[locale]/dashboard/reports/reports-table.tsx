"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { pick, formatShortDate } from "@/lib/localized";
import { publishStatusInfo } from "@/lib/status-maps";
import { getMemberById } from "@/data";
import type { Report, ReportType } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن تقرير...", en: "Search reports..." },
  columnTitle: { ar: "العنوان", en: "Title" },
  columnType: { ar: "النوع", en: "Type" },
  columnPeriod: { ar: "الفترة", en: "Period" },
  columnOwner: { ar: "المسؤول", en: "Owner" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnPublishDate: { ar: "تاريخ النشر", en: "Publish Date" },
  download: { ar: "تنزيل", en: "Download" },
};

const reportTypeLabels: Record<ReportType, { ar: string; en: string }> = {
  monthly: { ar: "شهري", en: "Monthly" },
  quarterly: { ar: "ربع سنوي", en: "Quarterly" },
  annual: { ar: "سنوي", en: "Annual" },
  project: { ar: "مشروع", en: "Project" },
  committee: { ar: "لجنة", en: "Committee" },
};

interface ReportsTableProps {
  reports: Report[];
  locale: string;
}

export function ReportsTable({ reports, locale }: ReportsTableProps) {
  const columns: ColumnDef<Report>[] = [
    {
      id: "title",
      header: pick(locale, copy.columnTitle),
      accessorFn: (row) => pick(locale, row.title),
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{pick(locale, row.original.title)}</span>
      ),
    },
    {
      id: "type",
      header: pick(locale, copy.columnType),
      accessorFn: (row) => pick(locale, reportTypeLabels[row.type]),
      cell: ({ row }) => (
        <Badge variant="secondary" className="font-normal">
          {pick(locale, reportTypeLabels[row.original.type])}
        </Badge>
      ),
    },
    {
      accessorKey: "period",
      header: pick(locale, copy.columnPeriod),
      cell: ({ row }) => <span className="text-sm text-muted-foreground">{row.original.period}</span>,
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
      accessorKey: "status",
      header: pick(locale, copy.columnStatus),
      cell: ({ row }) => {
        const status = publishStatusInfo(row.original.status);
        return <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />;
      },
    },
    {
      accessorKey: "publishDate",
      header: pick(locale, copy.columnPublishDate),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{formatShortDate(locale, row.original.publishDate)}</span>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: () => (
        <Button variant="ghost" size="sm">
          <DynamicIcon name="Download" />
          {pick(locale, copy.download)}
        </Button>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={reports}
      searchPlaceholder={pick(locale, copy.searchPlaceholder)}
      pageSize={10}
    />
  );
}
