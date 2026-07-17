"use client";

import { useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { pick, formatShortDate } from "@/lib/localized";
import { documentStatusInfo } from "@/lib/status-maps";
import { getMemberById } from "@/data";
import type { GovernanceDoc } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن إجراء...", en: "Search procedures..." },
  columnTitle: { ar: "المستند", en: "Document" },
  columnCategory: { ar: "التصنيف", en: "Category" },
  columnVersion: { ar: "الإصدار", en: "Version" },
  viewDocument: { ar: "عرض المستند", en: "View document" },
};

const fileTypeIcon: Record<GovernanceDoc["fileType"], string> = {
  pdf: "FileText",
  docx: "FileType",
};

interface ProceduresTableProps {
  docs: GovernanceDoc[];
  locale: string;
}

export function ProceduresTable({ docs, locale }: ProceduresTableProps) {
  const tCommon = useTranslations("common");

  const columns: ColumnDef<GovernanceDoc>[] = [
    {
      id: "document",
      header: pick(locale, copy.columnTitle),
      accessorFn: (row) => pick(locale, row.title),
      cell: ({ row }) => {
        const doc = row.original;
        return (
          <div className="flex items-start gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
              <DynamicIcon name={fileTypeIcon[doc.fileType]} className="size-4.5" />
            </span>
            <div className="flex flex-col">
              <span className="font-medium text-foreground">{pick(locale, doc.title)}</span>
              <span className="line-clamp-1 max-w-xs text-xs text-muted-foreground">{pick(locale, doc.summary)}</span>
            </div>
          </div>
        );
      },
    },
    {
      id: "category",
      header: pick(locale, copy.columnCategory),
      accessorFn: (row) => pick(locale, row.category),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{pick(locale, row.original.category)}</span>
      ),
    },
    {
      accessorKey: "version",
      header: pick(locale, copy.columnVersion),
      cell: ({ row }) => (
        <span className="text-sm whitespace-nowrap text-muted-foreground">v{row.original.version}</span>
      ),
    },
    {
      accessorKey: "status",
      header: tCommon("status"),
      cell: ({ row }) => {
        const status = documentStatusInfo(row.original.status);
        return <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />;
      },
    },
    {
      accessorKey: "effectiveDate",
      header: tCommon("date"),
      cell: ({ row }) => (
        <span className="text-sm whitespace-nowrap text-muted-foreground">
          {formatShortDate(locale, row.original.effectiveDate)}
        </span>
      ),
    },
    {
      id: "owner",
      header: tCommon("owner"),
      accessorFn: (row) => {
        const member = getMemberById(row.ownerId);
        return member ? pick(locale, member.name) : "";
      },
      cell: ({ row }) => {
        const member = getMemberById(row.original.ownerId);
        if (!member) return null;
        const name = pick(locale, member.name);
        return (
          <div className="flex items-center gap-2">
            <Avatar className="size-7">
              <AvatarImage src={member.avatarUrl} alt={name} />
              <AvatarFallback className="text-[10px]">{name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-foreground">{name}</span>
          </div>
        );
      },
    },
    {
      id: "actions",
      header: tCommon("actions"),
      enableSorting: false,
      cell: () => (
        <Button variant="ghost" size="icon" aria-label={pick(locale, copy.viewDocument)}>
          <DynamicIcon name="Eye" className="size-4" />
        </Button>
      ),
    },
  ];

  return (
    <DataTable columns={columns} data={docs} searchPlaceholder={pick(locale, copy.searchPlaceholder)} />
  );
}
