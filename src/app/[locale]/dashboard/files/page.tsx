"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { pick, formatShortDate } from "@/lib/localized";
import { getMemberById } from "@/data";

type FileType = "pdf" | "docx" | "xlsx" | "image" | "zip";

interface ClubFile {
  id: string;
  name: { ar: string; en: string };
  type: FileType;
  sizeKb: number;
  category: { ar: string; en: string };
  uploadedBy: string;
  uploadedDate: string;
}

const pageCopy = {
  eyebrow: { ar: "المكتب التشغيلي", en: "Operations Office" },
  title: { ar: "مدير الملفات", en: "File Manager" },
  description: {
    ar: "أرشيف مستندات النادي — التقارير والعقود والمواد التصميمية ومحاضر الاجتماعات في مكان واحد.",
    en: "The club's document archive — reports, contracts, design assets, and meeting records in one place.",
  },
  uploadFile: { ar: "رفع ملف", en: "Upload File" },
  uploadToastTitle: { ar: "الرفع غير مفعّل (تجريبي)", en: "Upload disabled (demo)" },
  uploadToastDescription: {
    ar: "هذه نسخة أولية تصميمية غير متصلة بخادم فعلي — لا يمكن رفع ملفات حقيقية.",
    en: "This is a design prototype not connected to a real backend — real files cannot be uploaded.",
  },
  downloadToastTitle: { ar: "التنزيل غير مفعّل (تجريبي)", en: "Download disabled (demo)" },
  downloadToastDescription: {
    ar: "بيانات تجريبية فقط — لا يوجد ملف فعلي للتنزيل.",
    en: "Mock data only — there is no real file to download.",
  },
  fileColumn: { ar: "الملف", en: "File" },
  categoryColumn: { ar: "التصنيف", en: "Category" },
  uploadedByColumn: { ar: "رفعه", en: "Uploaded by" },
  sizeColumn: { ar: "الحجم", en: "Size" },
};

const fileTypeIcon: Record<FileType, string> = {
  pdf: "FileText",
  docx: "FileType",
  xlsx: "FileSpreadsheet",
  image: "FileImage",
  zip: "FileArchive",
};

const files: ClubFile[] = [
  {
    id: "f-01",
    name: { ar: "التقرير السنوي 2025.pdf", en: "Annual Report 2025.pdf" },
    type: "pdf",
    sizeKb: 4820,
    category: { ar: "التقارير", en: "Reports" },
    uploadedBy: "m-01",
    uploadedDate: "2026-01-12",
  },
  {
    id: "f-02",
    name: { ar: "عقد شراكة - شركة نماء.docx", en: "Partnership Contract - Namaa Co.docx" },
    type: "docx",
    sizeKb: 186,
    category: { ar: "العقود", en: "Contracts" },
    uploadedBy: "m-08",
    uploadedDate: "2026-02-03",
  },
  {
    id: "f-03",
    name: { ar: "الميزانية التشغيلية Q2.xlsx", en: "Operations Budget Q2.xlsx" },
    type: "xlsx",
    sizeKb: 312,
    category: { ar: "المالية", en: "Finance" },
    uploadedBy: "m-04",
    uploadedDate: "2026-03-18",
  },
  {
    id: "f-04",
    name: { ar: "هوية النادي البصرية.zip", en: "Club Brand Identity.zip" },
    type: "zip",
    sizeKb: 15360,
    category: { ar: "التصميم", en: "Design" },
    uploadedBy: "m-11",
    uploadedDate: "2026-01-27",
  },
  {
    id: "f-05",
    name: { ar: "محضر اجتماع اللجنة التنفيذية.pdf", en: "Executive Committee Minutes.pdf" },
    type: "pdf",
    sizeKb: 540,
    category: { ar: "محاضر الاجتماعات", en: "Meeting Minutes" },
    uploadedBy: "m-01",
    uploadedDate: "2026-04-02",
  },
  {
    id: "f-06",
    name: { ar: "بوستر فعالية أسبوع الابتكار.jpg", en: "Innovation Week Poster.jpg" },
    type: "image",
    sizeKb: 2140,
    category: { ar: "التصميم", en: "Design" },
    uploadedBy: "m-11",
    uploadedDate: "2026-04-20",
  },
  {
    id: "f-07",
    name: { ar: "سياسة الجودة والامتثال.pdf", en: "Quality & Compliance Policy.pdf" },
    type: "pdf",
    sizeKb: 980,
    category: { ar: "الحوكمة", en: "Governance" },
    uploadedBy: "m-06",
    uploadedDate: "2025-11-15",
  },
  {
    id: "f-08",
    name: { ar: "قائمة المتقدمين للعضوية.xlsx", en: "Membership Applicants List.xlsx" },
    type: "xlsx",
    sizeKb: 96,
    category: { ar: "العضوية", en: "Membership" },
    uploadedBy: "m-14",
    uploadedDate: "2026-05-05",
  },
  {
    id: "f-09",
    name: { ar: "دليل الشريك الراعي.docx", en: "Sponsor Partner Guide.docx" },
    type: "docx",
    sizeKb: 410,
    category: { ar: "الشراكات", en: "Partnerships" },
    uploadedBy: "m-08",
    uploadedDate: "2026-05-22",
  },
  {
    id: "f-10",
    name: { ar: "صور معرض الإنجازات.zip", en: "Achievements Gallery Photos.zip" },
    type: "zip",
    sizeKb: 28650,
    category: { ar: "الوسائط", en: "Media" },
    uploadedBy: "m-17",
    uploadedDate: "2026-06-01",
  },
  {
    id: "f-11",
    name: { ar: "خطة تطوير المواهب 2026.pdf", en: "Talent Development Plan 2026.pdf" },
    type: "pdf",
    sizeKb: 1240,
    category: { ar: "تطوير المواهب", en: "Talent Development" },
    uploadedBy: "m-19",
    uploadedDate: "2026-06-14",
  },
  {
    id: "f-12",
    name: { ar: "لقطة من ورشة القيادة.png", en: "Leadership Workshop Snapshot.png" },
    type: "image",
    sizeKb: 3080,
    category: { ar: "الوسائط", en: "Media" },
    uploadedBy: "m-19",
    uploadedDate: "2026-07-02",
  },
];

function formatSize(sizeKb: number): string {
  if (sizeKb >= 1024) {
    return `${(sizeKb / 1024).toFixed(1)} MB`;
  }
  return `${sizeKb} KB`;
}

export default function FilesPage() {
  const locale = useLocale();
  const tCommon = useTranslations("common");

  const handleUpload = () => {
    toast.success(pick(locale, pageCopy.uploadToastTitle), {
      description: pick(locale, pageCopy.uploadToastDescription),
    });
  };

  const handleDownload = () => {
    toast.success(pick(locale, pageCopy.downloadToastTitle), {
      description: pick(locale, pageCopy.downloadToastDescription),
    });
  };

  const columns = useMemo<ColumnDef<ClubFile>[]>(
    () => [
      {
        accessorKey: "name",
        header: pick(locale, pageCopy.fileColumn),
        accessorFn: (row) => pick(locale, row.name),
        cell: ({ row }) => (
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
              <DynamicIcon name={fileTypeIcon[row.original.type]} className="size-4.5" />
            </span>
            <span className="font-medium text-foreground">{pick(locale, row.original.name)}</span>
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
        id: "uploadedBy",
        header: pick(locale, pageCopy.uploadedByColumn),
        accessorFn: (row) => {
          const member = getMemberById(row.uploadedBy);
          return member ? pick(locale, member.name) : "";
        },
        cell: ({ row }) => {
          const member = getMemberById(row.original.uploadedBy);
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
        accessorKey: "sizeKb",
        header: pick(locale, pageCopy.sizeColumn),
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground whitespace-nowrap">{formatSize(row.original.sizeKb)}</span>
        ),
      },
      {
        accessorKey: "uploadedDate",
        header: tCommon("date"),
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {formatShortDate(locale, row.original.uploadedDate)}
          </span>
        ),
      },
      {
        id: "actions",
        header: tCommon("actions"),
        enableSorting: false,
        cell: () => (
          <Button
            variant="ghost"
            size="icon"
            aria-label={tCommon("download")}
            onClick={() => handleDownload()}
          >
            <DynamicIcon name="Download" className="size-4" />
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
        actions={
          <Button onClick={handleUpload}>
            <DynamicIcon name="Upload" className="size-4" />
            {pick(locale, pageCopy.uploadFile)}
          </Button>
        }
      />

      <DataTable columns={columns} data={files} searchPlaceholder={tCommon("search")} />
    </div>
  );
}
