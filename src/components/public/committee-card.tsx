import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Committee } from "@/types";
import { pick } from "@/lib/localized";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { getMemberById } from "@/data";

export function CommitteeCard({ committee }: { committee: Committee }) {
  const locale = useLocale();
  const t = useTranslations("common");
  const lead = getMemberById(committee.leadId);

  return (
    <Link
      href={`/committees/${committee.slug}`}
      className="shine-hover group flex flex-col gap-4 rounded-lg bg-card p-6 shadow-xs"
    >
      <span
        className="flex size-11 items-center justify-center rounded-lg text-white"
        style={{ backgroundColor: `var(--chart-${committee.chartSlot})` }}
      >
        <DynamicIcon name={committee.icon} className="size-5.5" />
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold text-foreground group-hover:text-gold-600 dark:group-hover:text-gold-400">
          {pick(locale, committee.name)}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{pick(locale, committee.description)}</p>
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
        <span>{lead ? pick(locale, lead.name) : ""}</span>
        <span>
          {committee.memberIds.length} {t("members")}
        </span>
      </div>
    </Link>
  );
}
