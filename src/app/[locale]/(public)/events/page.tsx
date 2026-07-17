import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/shared/page-hero";
import { EmptyState } from "@/components/shared/empty-state";
import { EventCard } from "@/components/public/event-card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { RevealGroup } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import { events } from "@/data";

const heroImage = "";

const copy = {
  title: { ar: "الفعاليات", en: "Events" },
  description: {
    ar: "مؤتمرات وورش عمل وندوات ينظمها النادي ولجانه على مدار العام لتطوير الأعضاء وتعزيز الحوكمة والتميز التشغيلي.",
    en: "Conferences, workshops, and seminars organized by the club and its committees throughout the year to develop members and advance governance and operational excellence.",
  },
  upcoming: { ar: "القادمة", en: "Upcoming" },
  past: { ar: "المنتهية", en: "Past" },
  emptyUpcoming: { ar: "لا توجد فعاليات قادمة حاليًا", en: "No upcoming events right now" },
  emptyPast: { ar: "لا توجد فعاليات سابقة", en: "No past events" },
};

export default async function EventsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const upcomingEvents = events
    .filter((e) => e.status !== "past")
    .sort((a, b) => (a.date < b.date ? -1 : 1));
  const pastEvents = events
    .filter((e) => e.status === "past")
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <PageHero
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
        image={heroImage}
      />
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <Tabs defaultValue="upcoming">
          <TabsList className="mx-auto mb-8">
            <TabsTrigger value="upcoming">{pick(locale, copy.upcoming)}</TabsTrigger>
            <TabsTrigger value="past">{pick(locale, copy.past)}</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcomingEvents.length > 0 ? (
              <div className="flex flex-col gap-4">
                <RevealGroup stagger={70}>
                  {upcomingEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </RevealGroup>
              </div>
            ) : (
              <EmptyState icon="CalendarClock" title={pick(locale, copy.emptyUpcoming)} />
            )}
          </TabsContent>

          <TabsContent value="past">
            {pastEvents.length > 0 ? (
              <div className="flex flex-col gap-4">
                <RevealGroup stagger={60}>
                  {pastEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </RevealGroup>
              </div>
            ) : (
              <EmptyState icon="CalendarClock" title={pick(locale, copy.emptyPast)} />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
