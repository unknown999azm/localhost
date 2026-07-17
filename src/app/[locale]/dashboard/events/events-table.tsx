"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { ProgressWithLabel } from "@/components/shared/progress-with-label";
import { pick, formatShortDate } from "@/lib/localized";
import type { ClubEvent, EventType, EventStatus } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن فعالية...", en: "Search events..." },
  columnTitle: { ar: "الفعالية", en: "Event" },
  columnType: { ar: "النوع", en: "Type" },
  columnDate: { ar: "التاريخ", en: "Date" },
  columnLocation: { ar: "الموقع", en: "Location" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnRegistered: { ar: "التسجيل", en: "Registered" },
};

const eventTypeLabel: Record<EventType, { ar: string; en: string }> = {
  workshop: { ar: "ورشة عمل", en: "Workshop" },
  seminar: { ar: "ندوة", en: "Seminar" },
  competition: { ar: "مسابقة", en: "Competition" },
  social: { ar: "اجتماعي", en: "Social" },
  conference: { ar: "مؤتمر", en: "Conference" },
};

const eventStatusTone: Record<EventStatus, StatusTone> = {
  upcoming: "info",
  ongoing: "good",
  past: "neutral",
};
const eventStatusLabel: Record<EventStatus, { ar: string; en: string }> = {
  upcoming: { ar: "قادمة", en: "Upcoming" },
  ongoing: { ar: "جارية الآن", en: "Ongoing" },
  past: { ar: "منتهية", en: "Past" },
};

interface EventsTableProps {
  events: ClubEvent[];
  locale: string;
}

export function EventsTable({ events, locale }: EventsTableProps) {
  const columns: ColumnDef<ClubEvent>[] = [
    {
      id: "title",
      header: pick(locale, copy.columnTitle),
      accessorFn: (row) => pick(locale, row.title),
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{pick(locale, row.original.title)}</span>
      ),
    },
    {
      id: "type",
      header: pick(locale, copy.columnType),
      accessorFn: (row) => pick(locale, eventTypeLabel[row.type]),
      cell: ({ row }) => (
        <StatusBadge tone="neutral" label={pick(locale, eventTypeLabel[row.original.type])} showIcon={false} />
      ),
    },
    {
      id: "date",
      header: pick(locale, copy.columnDate),
      accessorKey: "date",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{formatShortDate(locale, row.original.date)}</span>
      ),
    },
    {
      id: "location",
      header: pick(locale, copy.columnLocation),
      accessorFn: (row) => pick(locale, row.location),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{pick(locale, row.original.location)}</span>
      ),
    },
    {
      accessorKey: "status",
      header: pick(locale, copy.columnStatus),
      cell: ({ row }) => {
        const status = row.original.status;
        return <StatusBadge tone={eventStatusTone[status]} label={pick(locale, eventStatusLabel[status])} showIcon={false} />;
      },
    },
    {
      id: "registered",
      header: pick(locale, copy.columnRegistered),
      accessorFn: (row) => row.registered,
      cell: ({ row }) => {
        const { registered, capacity } = row.original;
        const value = capacity > 0 ? Math.round((registered / capacity) * 100) : 0;
        return (
          <div className="flex min-w-32 items-center gap-2">
            <ProgressWithLabel value={value} className="flex-1" />
            <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
              {registered}/{capacity}
            </span>
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={events}
      searchPlaceholder={pick(locale, copy.searchPlaceholder)}
      pageSize={10}
    />
  );
}
