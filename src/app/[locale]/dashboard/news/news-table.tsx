"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { pick, formatShortDate } from "@/lib/localized";
import { getMemberById } from "@/data";
import type { NewsArticle } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن مقال...", en: "Search articles..." },
  columnTitle: { ar: "العنوان", en: "Title" },
  columnCategory: { ar: "التصنيف", en: "Category" },
  columnAuthor: { ar: "الكاتب", en: "Author" },
  columnPublishDate: { ar: "تاريخ النشر", en: "Publish Date" },
  columnFeatured: { ar: "مميز", en: "Featured" },
  featuredYes: { ar: "مميز", en: "Featured" },
  featuredNo: { ar: "عادي", en: "Regular" },
};

interface NewsTableProps {
  articles: NewsArticle[];
  locale: string;
}

export function NewsTable({ articles, locale }: NewsTableProps) {
  const columns: ColumnDef<NewsArticle>[] = [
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
      accessorFn: (row) => pick(locale, row.category),
      cell: ({ row }) => (
        <StatusBadge tone="neutral" label={pick(locale, row.original.category)} showIcon={false} />
      ),
    },
    {
      id: "author",
      header: pick(locale, copy.columnAuthor),
      accessorFn: (row) => {
        const author = getMemberById(row.authorId);
        return author ? pick(locale, author.name) : "";
      },
      cell: ({ row }) => {
        const author = getMemberById(row.original.authorId);
        return <span className="text-sm text-foreground">{author ? pick(locale, author.name) : "—"}</span>;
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
      accessorKey: "featured",
      header: pick(locale, copy.columnFeatured),
      cell: ({ row }) =>
        row.original.featured ? (
          <StatusBadge tone="good" icon="Star" label={pick(locale, copy.featuredYes)} />
        ) : (
          <span className="text-sm text-muted-foreground">{pick(locale, copy.featuredNo)}</span>
        ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={articles}
      searchPlaceholder={pick(locale, copy.searchPlaceholder)}
      pageSize={10}
    />
  );
}
