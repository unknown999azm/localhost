import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { AvatarStack } from "@/components/shared/avatar-stack";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { pick, formatDate } from "@/lib/localized";
import { meetingStatusInfo } from "@/lib/status-maps";
import { meetings, getMemberById } from "@/data";
import type { LocalizedText, Meeting, MeetingType } from "@/types";

const pageCopy: { eyebrow: LocalizedText; title: LocalizedText; description: LocalizedText } = {
  eyebrow: { ar: "التنسيق", en: "Coordination" },
  title: { ar: "الاجتماعات", en: "Meetings" },
  description: {
    ar: "جدول اجتماعات مجلس الإدارة واللجان والمشاريع، مع محاضر الاجتماعات المنتهية وقراراتها.",
    en: "Schedule of board, committee, and project meetings, with minutes and decisions for completed sessions.",
  },
};

const meetingTypeLabels: Record<MeetingType, LocalizedText> = {
  board: { ar: "مجلس الإدارة", en: "Board" },
  committee: { ar: "لجنة", en: "Committee" },
  project: { ar: "مشروع", en: "Project" },
  general: { ar: "عام", en: "General" },
};

const sectionCopy = {
  upcoming: {
    title: { ar: "الاجتماعات القادمة", en: "Upcoming" } as LocalizedText,
    description: {
      ar: "الاجتماعات المجدولة التي لم تُعقد بعد.",
      en: "Scheduled meetings that haven't taken place yet.",
    } as LocalizedText,
    empty: { ar: "لا توجد اجتماعات قادمة مجدولة حاليًا.", en: "No upcoming meetings scheduled right now." } as LocalizedText,
  },
  past: {
    title: { ar: "الاجتماعات السابقة", en: "Past" } as LocalizedText,
    description: {
      ar: "الاجتماعات المنتهية أو الملغاة، مع محاضرها وقراراتها إن وجدت.",
      en: "Completed or cancelled meetings, with minutes and decisions where available.",
    } as LocalizedText,
    empty: { ar: "لا توجد اجتماعات سابقة بعد.", en: "No past meetings yet." } as LocalizedText,
  },
};

function MeetingCard({ meeting, locale, showMinutes }: { meeting: Meeting; locale: string; showMinutes: boolean }) {
  const status = meetingStatusInfo(meeting.status);
  const typeLabel = meetingTypeLabels[meeting.type];
  const organizer = getMemberById(meeting.organizerId);
  const attendees = meeting.attendeeIds
    .map((id) => getMemberById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getMemberById>>[];

  const hasMinutes = showMinutes && (meeting.minutesSummary !== null || meeting.decisions.length > 0);

  return (
    <div className="flex flex-col gap-4 rounded-lg p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-foreground">{pick(locale, meeting.title)}</span>
            <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
              {pick(locale, typeLabel)}
            </span>
            <StatusBadge tone={status.tone} label={locale === "ar" ? status.ar : status.en} />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <DynamicIcon name="Calendar" className="size-3.5" />
              {formatDate(locale, meeting.date)} · {meeting.time}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DynamicIcon name="MapPin" className="size-3.5" />
              {pick(locale, meeting.location)}
            </span>
            {organizer && (
              <span className="inline-flex items-center gap-1.5">
                <DynamicIcon name="UserRound" className="size-3.5" />
                {pick(locale, organizer.name)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:flex-col sm:items-end">
          <AvatarStack
            people={attendees.map((m) => ({ id: m.id, name: pick(locale, m.name), avatarUrl: m.avatarUrl }))}
          />
          <span className="text-xs text-muted-foreground">
            {locale === "ar" ? `${attendees.length} مشاركًا` : `${attendees.length} attendees`}
          </span>
        </div>
      </div>

      {hasMinutes && (
        <Accordion>
          <AccordionItem value={meeting.id} className="border-t border-border pt-1">
            <AccordionTrigger>
              {locale === "ar" ? "محضر الاجتماع" : "Meeting minutes"}
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-3">
                {meeting.minutesSummary && (
                  <p className="leading-6 text-muted-foreground">{pick(locale, meeting.minutesSummary)}</p>
                )}
                {meeting.decisions.length > 0 && (
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-foreground">
                      {locale === "ar" ? "القرارات" : "Decisions"}
                    </span>
                    <ul className="flex flex-col gap-1.5">
                      {meeting.decisions.map((decision, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <DynamicIcon name="CircleCheck" className="mt-0.5 size-3.5 shrink-0 text-status-good" />
                          {pick(locale, decision)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  );
}

export default async function MeetingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("common");

  const upcomingMeetings = [...meetings]
    .filter((m) => m.status === "scheduled")
    .sort((a, b) => a.date.localeCompare(b.date));
  const pastMeetings = [...meetings]
    .filter((m) => m.status === "completed" || m.status === "cancelled")
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, pageCopy.eyebrow)}
        title={pick(locale, pageCopy.title)}
        description={pick(locale, pageCopy.description)}
      />

      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">
            {pick(locale, sectionCopy.upcoming.title)} ({upcomingMeetings.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            {pick(locale, sectionCopy.past.title)} ({pastMeetings.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          <Card>
            <CardHeader>
              <CardTitle>{pick(locale, sectionCopy.upcoming.title)}</CardTitle>
              <CardDescription>{pick(locale, sectionCopy.upcoming.description)}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {upcomingMeetings.length > 0 ? (
                upcomingMeetings.map((meeting) => (
                  <MeetingCard key={meeting.id} meeting={meeting} locale={locale} showMinutes={false} />
                ))
              ) : (
                <EmptyState
                  icon="CalendarClock"
                  title={t("noResults")}
                  description={pick(locale, sectionCopy.upcoming.empty)}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="past">
          <Card>
            <CardHeader>
              <CardTitle>{pick(locale, sectionCopy.past.title)}</CardTitle>
              <CardDescription>{pick(locale, sectionCopy.past.description)}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {pastMeetings.length > 0 ? (
                pastMeetings.map((meeting) => (
                  <MeetingCard key={meeting.id} meeting={meeting} locale={locale} showMinutes />
                ))
              ) : (
                <EmptyState
                  icon="History"
                  title={t("noResults")}
                  description={pick(locale, sectionCopy.past.empty)}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
