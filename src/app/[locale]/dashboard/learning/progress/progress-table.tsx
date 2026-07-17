"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { pick, formatShortDate } from "@/lib/localized";
import type { Member, MemberLearningProgress } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن عضو أو دورة...", en: "Search member or course..." },
  columnMember: { ar: "العضو", en: "Member" },
  columnItem: { ar: "الدورة / الخطوة", en: "Course / Step" },
  columnProgress: { ar: "التقدم", en: "Progress" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnUpdated: { ar: "تاريخ التحديث", en: "Updated Date" },
  course: { ar: "دورة", en: "Course" },
  onboarding: { ar: "تأهيل", en: "Onboarding" },
};

const progressStatusInfo: Record<
  MemberLearningProgress["status"],
  { tone: StatusTone; ar: string; en: string }
> = {
  "not-started": { tone: "neutral", ar: "لم تبدأ", en: "Not Started" },
  "in-progress": { tone: "info", ar: "قيد التنفيذ", en: "In Progress" },
  completed: { tone: "good", ar: "مكتملة", en: "Completed" },
};

export interface ProgressRow {
  progress: MemberLearningProgress;
  member: Member | undefined;
  itemLabel: string;
  itemKind: "course" | "onboarding";
}

interface ProgressTableProps {
  rows: ProgressRow[];
  locale: string;
}

export function ProgressTable({ rows, locale }: ProgressTableProps) {
  const columns: ColumnDef<ProgressRow>[] = [
    {
      id: "member",
      header: pick(locale, copy.columnMember),
      accessorFn: (row) => (row.member ? pick(locale, row.member.name) : ""),
      cell: ({ row }) => {
        const { member } = row.original;
        if (!member) return <span className="text-sm text-muted-foreground">—</span>;
        const name = pick(locale, member.name);
        return (
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={member.avatarUrl} alt={name} />
              <AvatarFallback className="text-xs">{name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{name}</span>
          </div>
        );
      },
    },
    {
      id: "item",
      header: pick(locale, copy.columnItem),
      accessorFn: (row) => row.itemLabel,
      cell: ({ row }) => {
        const { itemLabel, itemKind } = row.original;
        return (
          <div className="flex flex-col">
            <span className="text-sm text-foreground">{itemLabel || "—"}</span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <DynamicIcon name={itemKind === "course" ? "BookOpen" : "GraduationCap"} className="size-3.5" />
              {itemKind === "course" ? pick(locale, copy.course) : pick(locale, copy.onboarding)}
            </span>
          </div>
        );
      },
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
    <DataTable
      columns={columns}
      data={rows}
      searchPlaceholder={pick(locale, copy.searchPlaceholder)}
      pageSize={10}
    />
  );
}
