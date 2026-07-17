import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { PageHero } from "@/components/shared/page-hero";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { pick, formatDate } from "@/lib/localized";
import { getEventBySlug, getCommitteeById, events } from "@/data";

const statusTone = { upcoming: "info", ongoing: "good", past: "neutral" } as const;
const statusLabel = {
  upcoming: { ar: "قادمة", en: "Upcoming" },
  ongoing: { ar: "جارية الآن", en: "Ongoing" },
  past: { ar: "منتهية", en: "Past" },
};

const copy = {
  back: { ar: "الفعاليات", en: "Events" },
  date: { ar: "التاريخ", en: "Date" },
  location: { ar: "المكان", en: "Location" },
  capacity: { ar: "السعة", en: "Capacity" },
  registered: { ar: "مسجّل", en: "registered" },
  organizedBy: { ar: "تنظيم", en: "Organized by" },
  agenda: { ar: "جدول الأعمال", en: "Agenda" },
  speakers: { ar: "المتحدثون", en: "Speakers" },
  register: { ar: "سجّل الآن", en: "Register Now" },
  aboutEvent: { ar: "عن الفعالية", en: "About the Event" },
};

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const event = getEventBySlug(slug);
  if (!event) {
    notFound();
  }

  const tCommon = await getTranslations("common");
  const committee = event.committeeId ? getCommitteeById(event.committeeId) : undefined;
  const heroImage = event.coverImage;

  return (
    <div className="flex flex-col">
      <PageHero
        title={pick(locale, event.title)}
        image={heroImage}
        actions={
          <div className="flex flex-col items-center gap-3">
            <Link
              href="/events"
              className="flex w-fit items-center gap-1 text-xs font-medium text-white/80 transition-colors hover:text-white"
            >
              <DynamicIcon name="ArrowLeft" className="size-3.5 rtl:rotate-0 ltr:rotate-180" />
              {pick(locale, copy.back)}
            </Link>
            <StatusBadge tone={statusTone[event.status]} label={pick(locale, statusLabel[event.status])} showIcon={false} />
          </div>
        }
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Facts row */}
        <div className="grid grid-cols-2 gap-4 rounded-lg bg-card p-5 sm:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <DynamicIcon name="Calendar" className="size-3.5" />
              {pick(locale, copy.date)}
            </span>
            <span className="text-sm font-medium text-foreground">{formatDate(locale, event.date)}</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <DynamicIcon name="MapPin" className="size-3.5" />
              {pick(locale, copy.location)}
            </span>
            <span className="text-sm font-medium text-foreground">{pick(locale, event.location)}</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <DynamicIcon name="Users" className="size-3.5" />
              {pick(locale, copy.capacity)}
            </span>
            <span className="text-sm font-medium text-foreground">
              {event.registered}/{event.capacity} {pick(locale, copy.registered)}
            </span>
          </div>
          {committee && (
            <div className="flex flex-col gap-1.5">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <DynamicIcon name={committee.icon} className="size-3.5" />
                {pick(locale, copy.organizedBy)}
              </span>
              <Link
                href={`/committees/${committee.slug}`}
                className="text-sm font-medium text-gold-600 hover:underline dark:text-gold-400"
              >
                {pick(locale, committee.name)}
              </Link>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-foreground">{pick(locale, copy.aboutEvent)}</h2>
          <p className="leading-7 text-muted-foreground">{pick(locale, event.description)}</p>
        </div>

        {/* Agenda */}
        {event.agenda.length > 0 && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-foreground">{pick(locale, copy.agenda)}</h2>
            <ol className="flex flex-col gap-0">
              {event.agenda.map((item, index) => (
                <li key={index}>
                  <Reveal delay={index * 70} className="flex gap-4 border-s-2 border-border py-3 ps-4">
                    <span className="w-14 shrink-0 font-mono text-sm font-medium text-gold-600 dark:text-gold-400">
                      {item.time}
                    </span>
                    <span className="text-sm text-foreground">{pick(locale, item.title)}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Speakers */}
        {event.speakers.length > 0 && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-foreground">{pick(locale, copy.speakers)}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <RevealGroup stagger={80}>
                {event.speakers.map((speaker, index) => (
                  <div key={index} className="flex items-center gap-3 rounded-lg bg-card p-4">
                    <Avatar size="lg">
                      <AvatarImage src={speaker.avatarUrl} alt={pick(locale, speaker.name)} />
                      <AvatarFallback>{pick(locale, speaker.name).slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-foreground">{pick(locale, speaker.name)}</span>
                      <span className="text-xs text-muted-foreground">{pick(locale, speaker.title)}</span>
                    </div>
                  </div>
                ))}
              </RevealGroup>
            </div>
          </div>
        )}

        {/* Register CTA */}
        <div className="flex flex-col items-center gap-3 rounded-lg bg-secondary/40 p-8 text-center">
          <p className="text-sm text-muted-foreground">{tCommon("mockDataNotice")}</p>
          <Button size="lg" className="h-11 bg-gold-500 px-8 text-brand-900 hover:bg-gold-400">
            {pick(locale, copy.register)}
          </Button>
        </div>
      </div>
    </div>
  );
}
