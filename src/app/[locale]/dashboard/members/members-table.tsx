"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { pick, formatShortDate } from "@/lib/localized";
import { getCommitteeById } from "@/data";
import type { Member, MemberStatus } from "@/types";

const copy = {
  searchPlaceholder: { ar: "ابحث عن عضو...", en: "Search members..." },
  columnMember: { ar: "العضو", en: "Member" },
  columnRole: { ar: "الدور", en: "Role" },
  columnCommittee: { ar: "اللجنة", en: "Committee" },
  columnStatus: { ar: "الحالة", en: "Status" },
  columnJoinDate: { ar: "تاريخ الانضمام", en: "Join Date" },
  columnSkills: { ar: "المهارات", en: "Skills" },
};

function memberStatusInfo(status: MemberStatus): { tone: StatusTone; ar: string; en: string } {
  const map: Record<MemberStatus, { tone: StatusTone; ar: string; en: string }> = {
    active: { tone: "good", ar: "نشط", en: "Active" },
    onboarding: { tone: "info", ar: "قيد التأهيل", en: "Onboarding" },
    alumni: { tone: "neutral", ar: "خريج", en: "Alumnus" },
    "on-leave": { tone: "warning", ar: "في إجازة", en: "On Leave" },
  };
  return map[status];
}

interface MembersTableProps {
  members: Member[];
  locale: string;
}

export function MembersTable({ members, locale }: MembersTableProps) {
  const columns: ColumnDef<Member>[] = [
    {
      id: "member",
      header: pick(locale, copy.columnMember),
      accessorFn: (row) => pick(locale, row.name),
      cell: ({ row }) => {
        const member = row.original;
        const name = pick(locale, member.name);
        return (
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={member.avatarUrl} alt={name} />
              <AvatarFallback className="text-xs">{name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium text-foreground">{name}</span>
              <span className="text-xs text-muted-foreground">{pick(locale, member.level)}</span>
            </div>
          </div>
        );
      },
    },
    {
      id: "role",
      header: pick(locale, copy.columnRole),
      accessorFn: (row) => pick(locale, row.role),
      cell: ({ row }) => <span className="text-sm text-foreground">{pick(locale, row.original.role)}</span>,
    },
    {
      id: "committee",
      header: pick(locale, copy.columnCommittee),
      accessorFn: (row) => {
        const committee = row.committeeId ? getCommitteeById(row.committeeId) : null;
        return committee ? pick(locale, committee.shortName) : "";
      },
      cell: ({ row }) => {
        const committee = row.original.committeeId ? getCommitteeById(row.original.committeeId) : null;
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
        const status = memberStatusInfo(row.original.status);
        return <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />;
      },
    },
    {
      accessorKey: "joinDate",
      header: pick(locale, copy.columnJoinDate),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{formatShortDate(locale, row.original.joinDate)}</span>
      ),
    },
    {
      id: "skills",
      header: pick(locale, copy.columnSkills),
      accessorFn: (row) => row.skills.join(", "),
      cell: ({ row }) => {
        const skills = row.original.skills;
        const visible = skills.slice(0, 2);
        const remaining = skills.length - visible.length;
        return (
          <div className="flex flex-wrap items-center gap-1.5">
            {visible.map((skill) => (
              <Badge key={skill} variant="secondary" className="font-normal">
                {skill}
              </Badge>
            ))}
            {remaining > 0 && (
              <Badge variant="outline" className="font-normal text-muted-foreground">
                +{remaining}
              </Badge>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <DataTable columns={columns} data={members} searchPlaceholder={pick(locale, copy.searchPlaceholder)} pageSize={10} />
  );
}
