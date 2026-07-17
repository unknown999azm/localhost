"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { pick, formatShortDate } from "@/lib/localized";
import type { Member, MemberLearningProgress, OnboardingStep } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن عضو...", en: "Search members..." },
  columnMember: { ar: "العضو", en: "Member" },
  columnStep: { ar: "الخطوة الحالية", en: "Current Step" },
  columnProgress: { ar: "التقدم", en: "Progress" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnUpdated: { ar: "آخر تحديث", en: "Updated" },
};

const progressStatusInfo: Record<
  MemberLearningProgress["status"],
  { tone: StatusTone; ar: string; en: string }
> = {
  "not-started": { tone: "neutral", ar: "لم تبدأ", en: "Not Started" },
  "in-progress": { tone: "info", ar: "قيد التنفيذ", en: "In Progress" },
  completed: { tone: "good", ar: "مكتملة", en: "Completed" },
};

export interface OnboardingRow {
  member: Member;
  progress: MemberLearningProgress;
  step: OnboardingStep | undefined;
}

interface OnboardingTableProps {
  rows: OnboardingRow[];
  locale: string;
}

export function OnboardingTable({ rows, locale }: OnboardingTableProps) {
  const columns: ColumnDef<OnboardingRow>[] = [
    {
      id: "member",
      header: pick(locale, copy.columnMember),
      accessorFn: (row) => pick(locale, row.member.name),
      cell: ({ row }) => {
        const { member } = row.original;
        const name = pick(locale, member.name);
        return (
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={member.avatarUrl} alt={name} />
              <AvatarFallback className="text-xs">{name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium text-foreground">{name}</span>
              <span className="text-xs text-muted-foreground">{pick(locale, member.role)}</span>
            </div>
          </div>
        );
      },
    },
    {
      id: "step",
      header: pick(locale, copy.columnStep),
      accessorFn: (row) => (row.step ? pick(locale, row.step.title) : ""),
      cell: ({ row }) => (
        <span className="text-sm text-foreground">
          {row.original.step ? pick(locale, row.original.step.title) : "—"}
        </span>
      ),
    },
    {
      id: "progress",
      header: pick(locale, copy.columnProgress),
      accessorFn: (row) => row.progress.progress,
      cell: ({ row }) => <ProgressWithLabel value={row.original.progress.progress} className="w-40" />,
    },
    {
      id: "status",
      header: pick(locale, copy.columnStatus),
      accessorFn: (row) => row.progress.status,
      cell: ({ row }) => {
        const info = progressStatusInfo[row.original.progress.status];
        return <StatusBadge tone={info.tone} label={locale === "ar" ? info.ar : info.en} />;
      },
    },
    {
      id: "updated",
      header: pick(locale, copy.columnUpdated),
      accessorFn: (row) => row.progress.updatedDate,
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {formatShortDate(locale, row.original.progress.updatedDate)}
        </span>
      ),
    },
  ];

  return (
    <DataTable columns={columns} data={rows} searchPlaceholder={pick(locale, copy.searchPlaceholder)} />
  );
}
