"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { pick, formatShortDate } from "@/lib/localized";
import { complianceStatusInfo } from "@/lib/status-maps";
import { getMemberById, getCommitteeById } from "@/data";
import type { QualityRecord } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن سجل...", en: "Search records..." },
  columnTitle: { ar: "السجل", en: "Record" },
  columnFramework: { ar: "الإطار المرجعي", en: "Framework" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnScore: { ar: "النسبة", en: "Score" },
  columnOwner: { ar: "المسؤول", en: "Owner" },
  columnLastAudit: { ar: "آخر تدقيق", en: "Last Audit" },
  columnNextAudit: { ar: "التدقيق القادم", en: "Next Audit" },
  columnCommittee: { ar: "اللجنة", en: "Committee" },
  columnNotes: { ar: "ملاحظات", en: "Notes" },
};

interface QualityTableProps {
  records: QualityRecord[];
  locale: string;
}

export function QualityTable({ records, locale }: QualityTableProps) {
  const columns: ColumnDef<QualityRecord>[] = [
    {
      id: "title",
      header: pick(locale, copy.columnTitle),
      accessorFn: (row) => pick(locale, row.title),
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{pick(locale, row.original.title)}</span>
      ),
    },
    {
      id: "framework",
      header: pick(locale, copy.columnFramework),
      accessorFn: (row) => pick(locale, row.framework),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{pick(locale, row.original.framework)}</span>
      ),
    },
    {
      accessorKey: "status",
      header: pick(locale, copy.columnStatus),
      cell: ({ row }) => {
        const status = complianceStatusInfo(row.original.status);
        return <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />;
      },
    },
    {
      accessorKey: "scorePercent",
      header: pick(locale, copy.columnScore),
      cell: ({ row }) => <ProgressWithLabel value={row.original.scorePercent} className="min-w-28" />,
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
      accessorKey: "lastAuditDate",
      header: pick(locale, copy.columnLastAudit),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {formatShortDate(locale, row.original.lastAuditDate)}
        </span>
      ),
    },
    {
      accessorKey: "nextAuditDate",
      header: pick(locale, copy.columnNextAudit),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {formatShortDate(locale, row.original.nextAuditDate)}
        </span>
      ),
    },
    {
      id: "committee",
      header: pick(locale, copy.columnCommittee),
      accessorFn: (row) => {
        const committee = row.committeeId ? getCommitteeById(row.committeeId) : undefined;
        return committee ? pick(locale, committee.shortName) : "";
      },
      cell: ({ row }) => {
        const committee = row.original.committeeId ? getCommitteeById(row.original.committeeId) : undefined;
        return (
          <span className="text-sm text-muted-foreground">
            {committee ? pick(locale, committee.shortName) : "—"}
          </span>
        );
      },
    },
    {
      id: "notes",
      header: pick(locale, copy.columnNotes),
      accessorFn: (row) => pick(locale, row.notes),
      cell: ({ row }) => {
        const note = pick(locale, row.original.notes);
        return (
          <span title={note} className="block max-w-56 truncate text-sm text-muted-foreground">
            {note}
          </span>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={records}
      searchPlaceholder={pick(locale, copy.searchPlaceholder)}
      pageSize={10}
    />
  );
}
