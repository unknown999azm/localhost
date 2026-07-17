import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { pick } from "@/lib/localized";
import { members } from "@/data";
import { MembersTable } from "./members-table";

const copy = {
  eyebrow: { ar: "إدارة الأعضاء", en: "Member Management" },
  title: { ar: "الأعضاء", en: "Members" },
  description: {
    ar: "قائمة بجميع أعضاء النادي مع أدوارهم ولجانهم وحالتهم وتاريخ انضمامهم ومهاراتهم.",
    en: "A list of all club members with their roles, committees, status, join date, and skills.",
  },
  addMember: { ar: "إضافة عضو", en: "Add Member" },
};

export default async function DashboardMembersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
        actions={
          <Button>
            <DynamicIcon name="UserPlus" />
            {pick(locale, copy.addMember)}
          </Button>
        }
      />

      <MembersTable members={members} locale={locale} />
    </div>
  );
}
