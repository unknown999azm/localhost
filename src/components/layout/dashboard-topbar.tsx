"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { dashboardNavGroups } from "@/lib/nav-config";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";
import { getMemberById } from "@/data";
import { pick } from "@/lib/localized";

const currentUserId = "m-01";

const notifications = [
  { id: "n1", ar: "طلب اعتماد جديد على مشروع منصة عزم الرقمية", en: "New approval request on Azm Digital Platform" },
  { id: "n2", ar: "مخاطرة حرجة تحتاج مراجعة عاجلة", en: "A critical risk needs urgent review" },
  { id: "n3", ar: "اجتماع مجلس الإدارة خلال ٣ أيام", en: "Board meeting in 3 days" },
];

export function DashboardTopbar() {
  const locale = useLocale();
  const t = useTranslations("common");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const currentUser = getMemberById(currentUserId);

  const currentItem = dashboardNavGroups
    .flatMap((g) => g.items)
    .find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));

  const title = currentItem ? (locale === "ar" ? currentItem.labelAr : currentItem.labelEn) : tNav("dashboard");

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur supports-backdrop-filter:bg-background/70">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-5" />
      <h1 className="truncate text-sm font-semibold text-foreground">{title}</h1>

      <div className="ms-auto flex items-center gap-2">
        <div className="relative hidden sm:block">
          <DynamicIcon
            name="Search"
            className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input placeholder={t("search")} className="h-8 w-56 ps-8 text-sm" />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="relative" />}>
            <DynamicIcon name="Bell" className="size-4.5" />
            <span className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-status-critical" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>{locale === "ar" ? "الإشعارات" : "Notifications"}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((n) => (
              <DropdownMenuItem key={n.id} className="whitespace-normal py-2">
                {locale === "ar" ? n.ar : n.en}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <LocaleSwitcher />
        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="rounded-full" />}>
            <Avatar className="size-7">
              <AvatarImage src={currentUser?.avatarUrl} alt="" />
              <AvatarFallback>AZ</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">
                {currentUser ? pick(locale, currentUser.name) : ""}
              </span>
              <span className="text-xs font-normal text-muted-foreground">
                {currentUser ? pick(locale, currentUser.role) : ""}
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/dashboard/settings" />}>
              <DynamicIcon name="Settings" />
              {locale === "ar" ? "الإعدادات" : "Settings"}
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/" />}>
              <DynamicIcon name="Globe" />
              {locale === "ar" ? "الموقع العام" : "Public Site"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <DynamicIcon name="LogOut" />
              {locale === "ar" ? "تسجيل الخروج" : "Sign Out"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
