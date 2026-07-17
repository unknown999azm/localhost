"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { pick, formatShortDate } from "@/lib/localized";
import { formTemplates } from "@/data";
import type { FormTemplate } from "@/types";

const pageCopy = {
  eyebrow: { ar: "المكتب التشغيلي", en: "Operations Office" },
  title: { ar: "مكتبة النماذج", en: "Forms Library" },
  description: {
    ar: "نماذج ومستندات جاهزة للاستخدام — عضوية، مشاريع، حوكمة، شراكات، وأكثر — في مكان واحد.",
    en: "Ready-to-use templates and documents — membership, projects, governance, partnerships, and more — in one place.",
  },
  downloadToastTitle: { ar: "التنزيل غير مفعّل (تجريبي)", en: "Download disabled (demo)" },
  downloadToastDescription: {
    ar: "بيانات تجريبية فقط — لا يوجد ملف فعلي للتنزيل.",
    en: "Mock data only — there is no real file to download.",
  },
  titleColumn: { ar: "النموذج", en: "Template" },
  categoryColumn: { ar: "التصنيف", en: "Category" },
  formatColumn: { ar: "الصيغة", en: "Format" },
  sizeColumn: { ar: "الحجم", en: "Size" },
  downloadsColumn: { ar: "التنزيلات", en: "Downloads" },
  updatedColumn: { ar: "آخر تحديث", en: "Updated" },
};

const formatIcon: Record<FormTemplate["format"], string> = {
  pdf: "FileText",
  docx: "FileType",
  xlsx: "FileSpreadsheet",
};

function formatSize(sizeKb: number): string {
  if (sizeKb >= 1024) {
    return `${(sizeKb / 1024).toFixed(1)} MB`;
  }
  return `${sizeKb} KB`;
}

export default function LibraryPage() {
  const locale = useLocale();
  const tCommon = useTranslations("common");

  const handleDownload = () => {
    toast.success(pick(locale, pageCopy.downloadToastTitle), {
      description: pick(locale, pageCopy.downloadToastDescription),
    });
  };

  const columns = useMemo<ColumnDef<FormTemplate>[]>(
    () => [
      {
        accessorKey: "title",
        header: pick(locale, pageCopy.titleColumn),
        accessorFn: (row) => pick(locale, row.title),
        cell: ({ row }) => (
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
              <DynamicIcon name={formatIcon[row.original.format]} className="size-4.5" />
            </span>
            <span className="font-medium text-foreground">{pick(locale, row.original.title)}</span>
          </div>
        ),
      },
      {
        accessorKey: "category",
        header: pick(locale, pageCopy.categoryColumn),
        accessorFn: (row) => pick(locale, row.category),
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground">{pick(locale, row.original.category)}</span>
        ),
      },
      {
        accessorKey: "format",
        header: pick(locale, pageCopy.formatColumn),
        cell: ({ row }) => (
          <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-secondary-foreground">
            {row.original.format}
          </span>
        ),
      },
      {
        accessorKey: "sizeKb",
        header: pick(locale, pageCopy.sizeColumn),
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground whitespace-nowrap">{formatSize(row.original.sizeKb)}</span>
        ),
      },
      {
        accessorKey: "downloads",
        header: pick(locale, pageCopy.downloadsColumn),
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground whitespace-nowrap">{row.original.downloads}</span>
        ),
      },
      {
        accessorKey: "updatedDate",
        header: pick(locale, pageCopy.updatedColumn),
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {formatShortDate(locale, row.original.updatedDate)}
          </span>
        ),
      },
      {
        id: "actions",
        header: tCommon("actions"),
        enableSorting: false,
        cell: () => (
          <Button variant="outline" size="sm" onClick={() => handleDownload()}>
            <DynamicIcon name="Download" className="size-4" />
            {tCommon("download")}
          </Button>
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale],
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, pageCopy.eyebrow)}
        title={pick(locale, pageCopy.title)}
        description={pick(locale, pageCopy.description)}
      />

      <DataTable columns={columns} data={formTemplates} searchPlaceholder={tCommon("search")} />
    </div>
  );
}
