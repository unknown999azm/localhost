"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Link } from "@/i18n/navigation";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { pick, formatCurrency } from "@/lib/localized";
import { workStatusInfo, priorityInfo } from "@/lib/status-maps";
import { getCommitteeById, getMemberById } from "@/data";
import type { Project } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن مشروع...", en: "Search projects..." },
  columnTitle: { ar: "المشروع", en: "Project" },
  columnCommittee: { ar: "اللجنة", en: "Committee" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnPriority: { ar: "الأولوية", en: "Priority" },
  columnProgress: { ar: "التقدم", en: "Progress" },
  columnOwner: { ar: "المسؤول", en: "Owner" },
  columnBudget: { ar: "الميزانية", en: "Budget" },
};

interface ProjectsTableProps {
  projects: Project[];
  locale: string;
}

export function ProjectsTable({ projects, locale }: ProjectsTableProps) {
  const columns: ColumnDef<Project>[] = [
    {
      id: "title",
      header: pick(locale, copy.columnTitle),
      accessorFn: (row) => pick(locale, row.title),
      cell: ({ row }) => (
        <Link
          href={`/dashboard/projects/${row.original.id}`}
          className="font-medium text-foreground hover:text-gold-600 hover:underline dark:hover:text-gold-400"
        >
          {pick(locale, row.original.title)}
        </Link>
      ),
    },
    {
      id: "committee",
      header: pick(locale, copy.columnCommittee),
      accessorFn: (row) => {
        const committee = getCommitteeById(row.committeeId);
        return committee ? pick(locale, committee.shortName) : "";
      },
      cell: ({ row }) => {
        const committee = getCommitteeById(row.original.committeeId);
        return (
          <span className="text-sm text-muted-foreground">
            {committee ? pick(locale, committee.shortName) : "—"}
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: pick(locale, copy.columnStatus),
      cell: ({ row }) => {
        const status = workStatusInfo(row.original.status);
        return <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />;
      },
    },
    {
      accessorKey: "priority",
      header: pick(locale, copy.columnPriority),
      cell: ({ row }) => {
        const priority = priorityInfo(row.original.priority);
        return <StatusBadge tone={priority.tone} label={locale === "ar" ? priority.ar : priority.en} showIcon={false} />;
      },
    },
    {
      accessorKey: "progress",
      header: pick(locale, copy.columnProgress),
      cell: ({ row }) => <ProgressWithLabel value={row.original.progress} className="min-w-32" />,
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
      accessorKey: "budgetAllocated",
      header: pick(locale, copy.columnBudget),
      cell: ({ row }) => (
        <span className="font-mono text-sm tabular-nums text-foreground">
          {formatCurrency(locale, row.original.budgetAllocated, row.original.currency)}
        </span>
      ),
    },
  ];

  return (
    <DataTable columns={columns} data={projects} searchPlaceholder={pick(locale, copy.searchPlaceholder)} pageSize={10} />
  );
}
