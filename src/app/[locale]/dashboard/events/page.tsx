import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { pick } from "@/lib/localized";
import { events } from "@/data";
import { EventsTable } from "./events-table";

const copy = {
  eyebrow: { ar: "إدارة الفعاليات", en: "Event Management" },
  title: { ar: "الفعاليات", en: "Events" },
  description: {
    ar: "قائمة بجميع فعاليات النادي مع نوعها وتاريخها وموقعها وحالتها ونسبة التسجيل فيها.",
    en: "A list of all club events with their type, date, location, status, and registration levels.",
  },
  newEvent: { ar: "فعالية جديدة", en: "New Event" },
};

export default async function DashboardEventsPage({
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
            <DynamicIcon name="Plus" />
            {pick(locale, copy.newEvent)}
          </Button>
        }
      />

      <EventsTable events={events} locale={locale} />
    </div>
  );
}
