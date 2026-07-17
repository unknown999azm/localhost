"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Link } from "@/i18n/navigation";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { pick, formatCurrency } from "@/lib/localized";
import { workStatusInfo, priorityInfo } from "@/lib/status-maps";
import type { Project } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن مشروع...", en: "Search projects..." },
  columnTitle: { ar: "المشروع", en: "Project" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnPriority: { ar: "الأولوية", en: "Priority" },
  columnProgress: { ar: "التقدم", en: "Progress" },
  columnBudget: { ar: "الميزانية", en: "Budget" },
};

interface CommitteeProjectsTableProps {
  projects: Project[];
  locale: string;
}

export function CommitteeProjectsTable({ projects, locale }: CommitteeProjectsTableProps) {
  const columns: ColumnDef<Project>[] = [
    {
      accessorKey: "title",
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
    <DataTable
      columns={columns}
      data={projects}
      searchPlaceholder={pick(locale, copy.searchPlaceholder)}
      pageSize={8}
    />
  );
}
