"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { pick, formatDate, formatNumber } from "@/lib/localized";
import { getMemberById, committees, members } from "@/data";

const pageCopy = {
  eyebrow: { ar: "المكتب التشغيلي", en: "Operations Office" },
  title: { ar: "الإعدادات", en: "Settings" },
  description: {
    ar: "إدارة تفضيلات حسابك ومظهر لوحة التحكم وإشعاراتك.",
    en: "Manage your account preferences, dashboard appearance, and notifications.",
  },
  profileTitle: { ar: "الملف الشخصي", en: "Profile" },
  profileDescription: {
    ar: "بيانات حسابك الحالية داخل لوحة تحكم النادي.",
    en: "Your current account details within the club dashboard.",
  },
  editProfile: { ar: "تعديل الملف الشخصي", en: "Edit Profile" },
  editProfileToastTitle: { ar: "التعديل غير مفعّل (تجريبي)", en: "Editing disabled (demo)" },
  editProfileToastDescription: {
    ar: "بيانات تجريبية فقط — هذه نسخة أولية تصميمية غير متصلة بخادم فعلي.",
    en: "Mock data only — this is a design prototype not connected to a real backend.",
  },
  emailLabel: { ar: "البريد الإلكتروني", en: "Email" },
  roleLabel: { ar: "الدور", en: "Role" },
  appearanceTitle: { ar: "المظهر", en: "Appearance" },
  appearanceDescription: {
    ar: "تحكّم في لغة العرض ومظهر الألوان في لوحة التحكم.",
    en: "Control the display language and color theme of the dashboard.",
  },
  languageLabel: { ar: "اللغة", en: "Language" },
  languageHint: { ar: "اختر لغة عرض واجهة النادي", en: "Choose the club interface display language" },
  themeLabel: { ar: "الوضع الليلي", en: "Theme" },
  themeHint: { ar: "التبديل بين الوضعين الفاتح والداكن", en: "Switch between light and dark mode" },
  notificationsTitle: { ar: "الإشعارات", en: "Notifications" },
  notificationsDescription: {
    ar: "تحكّم في القنوات التي تصلك عبرها تنبيهات النادي (تجريبي — لا يتم حفظ التغييرات).",
    en: "Control which channels deliver club alerts to you (demo — changes are not saved).",
  },
  clubInfoTitle: { ar: "معلومات النادي", en: "Club Information" },
  clubInfoDescription: {
    ar: "حقائق أساسية عن هيكل النادي وتاريخ تأسيسه.",
    en: "Key facts about the club's structure and founding history.",
  },
  foundingDateLabel: { ar: "تاريخ التأسيس", en: "Founding Date" },
  memberCountLabel: { ar: "عدد الأعضاء", en: "Member Count" },
  committeeCountLabel: { ar: "عدد اللجان", en: "Committee Count" },
};

const notificationRows = [
  {
    id: "email" as const,
    icon: "Mail",
    label: { ar: "إشعارات البريد الإلكتروني", en: "Email Notifications" },
    description: {
      ar: "استقبال ملخصات وتنبيهات النادي عبر البريد الإلكتروني.",
      en: "Receive club summaries and alerts via email.",
    },
    defaultChecked: true,
  },
  {
    id: "meetings" as const,
    icon: "CalendarClock",
    label: { ar: "تذكير الاجتماعات", en: "Meeting Reminders" },
    description: {
      ar: "تنبيه قبل موعد الاجتماعات المجدولة التي أنت طرف فيها.",
      en: "Get reminded ahead of scheduled meetings you're part of.",
    },
    defaultChecked: true,
  },
  {
    id: "risks" as const,
    icon: "TriangleAlert",
    label: { ar: "تنبيهات المخاطر", en: "Risk Alerts" },
    description: {
      ar: "إشعار فوري عند تسجيل مخاطر عالية الخطورة على مشاريعك.",
      en: "Immediate alerts when high-severity risks are logged on your projects.",
    },
    defaultChecked: true,
  },
  {
    id: "digest" as const,
    icon: "NotebookText",
    label: { ar: "الملخص الأسبوعي", en: "Weekly Digest" },
    description: {
      ar: "ملخص أسبوعي بأداء اللجان ومؤشرات الأداء الرئيسية.",
      en: "A weekly recap of committee performance and key KPIs.",
    },
    defaultChecked: false,
  },
];

export default function SettingsPage() {
  const locale = useLocale();

  const currentUser = getMemberById("m-01");

  const [notifications, setNotifications] = useState<Record<string, boolean>>(
    Object.fromEntries(notificationRows.map((row) => [row.id, row.defaultChecked])),
  );

  const handleEditProfile = () => {
    toast.success(pick(locale, pageCopy.editProfileToastTitle), {
      description: pick(locale, pageCopy.editProfileToastDescription),
    });
  };

  const toggleNotification = (id: string) => {
    setNotifications((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const foundingDate = committees.reduce(
    (earliest, c) => (c.establishedDate < earliest ? c.establishedDate : earliest),
    committees[0]?.establishedDate ?? "2022-09-01",
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, pageCopy.eyebrow)}
        title={pick(locale, pageCopy.title)}
        description={pick(locale, pageCopy.description)}
      />

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, pageCopy.profileTitle)}</CardTitle>
          <CardDescription>{pick(locale, pageCopy.profileDescription)}</CardDescription>
        </CardHeader>
        <CardContent>
          {currentUser && (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <Avatar size="lg">
                  <AvatarImage src={currentUser.avatarUrl} alt={pick(locale, currentUser.name)} />
                  <AvatarFallback>{pick(locale, currentUser.name).slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-foreground">{pick(locale, currentUser.name)}</span>
                  <span className="text-sm text-muted-foreground">{pick(locale, currentUser.role)}</span>
                  <span className="text-xs text-muted-foreground">
                    {pick(locale, pageCopy.emailLabel)}: {currentUser.email}
                  </span>
                </div>
              </div>
              <Button variant="outline" onClick={handleEditProfile}>
                <DynamicIcon name="Pencil" className="size-4" />
                {pick(locale, pageCopy.editProfile)}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, pageCopy.appearanceTitle)}</CardTitle>
          <CardDescription>{pick(locale, pageCopy.appearanceDescription)}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4 rounded-lg p-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">{pick(locale, pageCopy.languageLabel)}</span>
              <span className="text-xs text-muted-foreground">{pick(locale, pageCopy.languageHint)}</span>
            </div>
            <LocaleSwitcher />
          </div>
          <div className="flex items-center justify-between gap-4 rounded-lg p-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">{pick(locale, pageCopy.themeLabel)}</span>
              <span className="text-xs text-muted-foreground">{pick(locale, pageCopy.themeHint)}</span>
            </div>
            <ThemeToggle />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, pageCopy.notificationsTitle)}</CardTitle>
          <CardDescription>{pick(locale, pageCopy.notificationsDescription)}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col">
          {notificationRows.map((row, index) => (
            <div key={row.id}>
              <div className="flex items-center justify-between gap-4 py-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                    <DynamicIcon name={row.icon} className="size-4" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <Label htmlFor={`notif-${row.id}`} className="text-sm font-medium text-foreground">
                      {pick(locale, row.label)}
                    </Label>
                    <span className="text-xs text-muted-foreground">{pick(locale, row.description)}</span>
                  </div>
                </div>
                <Switch
                  id={`notif-${row.id}`}
                  checked={notifications[row.id]}
                  onCheckedChange={() => toggleNotification(row.id)}
                />
              </div>
              {index < notificationRows.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{pick(locale, pageCopy.clubInfoTitle)}</CardTitle>
          <CardDescription>{pick(locale, pageCopy.clubInfoDescription)}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1 rounded-lg p-4">
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <DynamicIcon name="CalendarDays" className="size-3.5" />
                {pick(locale, pageCopy.foundingDateLabel)}
              </span>
              <span className="text-lg font-semibold text-foreground">{formatDate(locale, foundingDate)}</span>
            </div>
            <div className="flex flex-col gap-1 rounded-lg p-4">
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <DynamicIcon name="Users" className="size-3.5" />
                {pick(locale, pageCopy.memberCountLabel)}
              </span>
              <span className="text-lg font-semibold text-foreground">
                {formatNumber(locale, members.length)}
              </span>
            </div>
            <div className="flex flex-col gap-1 rounded-lg p-4">
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <DynamicIcon name="Layers" className="size-3.5" />
                {pick(locale, pageCopy.committeeCountLabel)}
              </span>
              <span className="text-lg font-semibold text-foreground">
                {formatNumber(locale, committees.length)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
