import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { ClubEvent } from "@/types";
import { pick, formatShortDate } from "@/lib/localized";
import { StatusBadge } from "@/components/shared/status-badge";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";

const statusTone = { upcoming: "info", ongoing: "good", past: "neutral" } as const;
const statusLabel = {
  upcoming: { ar: "قادمة", en: "Upcoming" },
  ongoing: { ar: "جارية الآن", en: "Ongoing" },
  past: { ar: "منتهية", en: "Past" },
};

export function EventCard({ event }: { event: ClubEvent }) {
  const locale = useLocale();
  const t = useTranslations("common");

  return (
    <Link
      href={`/events/${event.slug}`}
      className="shine-hover group flex flex-col rounded-lg bg-card shadow-xs sm:flex-row"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-muted sm:aspect-square sm:w-44">
        <ImageOrPlaceholder
          src={event.coverImage}
          alt={pick(locale, event.title)}
          fill
          icon="CalendarDays"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="176px"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2">
          <StatusBadge
            tone={statusTone[event.status]}
            label={pick(locale, statusLabel[event.status])}
            showIcon={false}
          />
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <DynamicIcon name="Calendar" className="size-3.5" />
            {formatShortDate(locale, event.date)}
          </span>
        </div>
        <h3 className="line-clamp-2 font-semibold text-foreground">{pick(locale, event.title)}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{pick(locale, event.description)}</p>
        <div className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <DynamicIcon name="MapPin" className="size-3.5" />
            {pick(locale, event.location)}
          </span>
          <span className="flex items-center gap-1">
            <DynamicIcon name="Users" className="size-3.5" />
            {event.registered}/{event.capacity} {t("members")}
          </span>
        </div>
      </div>
    </Link>
  );
}
