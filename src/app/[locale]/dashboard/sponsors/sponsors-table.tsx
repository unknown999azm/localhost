"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { pick, formatShortDate } from "@/lib/localized";
import type { Partner, PartnerTier } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن راعٍ أو شريك...", en: "Search sponsors or partners..." },
  columnPartner: { ar: "الراعي / الشريك", en: "Sponsor / Partner" },
  columnTier: { ar: "الفئة", en: "Tier" },
  columnWebsite: { ar: "الموقع الإلكتروني", en: "Website" },
  columnSince: { ar: "شريك منذ", en: "Partner Since" },
};

function partnerTierInfo(tier: PartnerTier): { tone: StatusTone; ar: string; en: string } {
  const map: Record<PartnerTier, { tone: StatusTone; ar: string; en: string }> = {
    strategic: { tone: "info", ar: "استراتيجي", en: "Strategic" },
    gold: { tone: "warning", ar: "ذهبي", en: "Gold" },
    silver: { tone: "neutral", ar: "فضي", en: "Silver" },
    media: { tone: "serious", ar: "إعلامي", en: "Media" },
    academic: { tone: "good", ar: "أكاديمي", en: "Academic" },
  };
  return map[tier];
}

interface SponsorsTableProps {
  partners: Partner[];
  locale: string;
}

export function SponsorsTable({ partners, locale }: SponsorsTableProps) {
  const columns: ColumnDef<Partner>[] = [
    {
      id: "partner",
      header: pick(locale, copy.columnPartner),
      accessorFn: (row) => row.name,
      cell: ({ row }) => {
        const partner = row.original;
        return (
          <div className="flex items-center gap-3">
            <div className="relative size-10 shrink-0 overflow-hidden rounded-md bg-muted">
              <ImageOrPlaceholder src={partner.logoUrl} alt={partner.name} fill sizes="40px" icon="Building2" className="object-cover" />
            </div>
            <span className="font-medium text-foreground">{partner.name}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "tier",
      header: pick(locale, copy.columnTier),
      cell: ({ row }) => {
        const tier = partnerTierInfo(row.original.tier);
        return <StatusBadge tone={tier.tone} label={locale === "ar" ? tier.ar : tier.en} />;
      },
    },
    {
      id: "website",
      header: pick(locale, copy.columnWebsite),
      accessorFn: (row) => row.website,
      cell: ({ row }) => (
        <a
          href={row.original.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-gold-600 hover:underline dark:text-gold-400"
        >
          {row.original.website.replace(/^https?:\/\//, "")}
          <DynamicIcon name="ExternalLink" className="size-3.5" />
        </a>
      ),
    },
    {
      accessorKey: "since",
      header: pick(locale, copy.columnSince),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{formatShortDate(locale, row.original.since)}</span>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={partners}
      searchPlaceholder={pick(locale, copy.searchPlaceholder)}
      pageSize={10}
    />
  );
}
