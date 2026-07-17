"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { dashboardNavGroups } from "@/lib/nav-config";
import { getMemberById } from "@/data";
import { pick } from "@/lib/localized";
import { siteContent } from "@/content/site-content";

const currentUserId = "m-01";

export function DashboardSidebar() {
  const locale = useLocale();
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const currentUser = getMemberById(currentUserId);

  return (
    <Sidebar side={locale === "ar" ? "right" : "left"} collapsible="icon">
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2.5 px-2 py-1.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-gold-500 text-sm font-bold text-brand-900">
            {pick(locale, siteContent.brand.nameShort).slice(0, 1)}
          </span>
          <span className="truncate text-sm font-semibold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            {pick(locale, siteContent.brand.name)}
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {dashboardNavGroups.map((group) => (
          <SidebarGroup key={group.key}>
            <SidebarGroupLabel>{locale === "ar" ? group.labelAr : group.labelEn}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <SidebarMenuItem key={item.key}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={locale === "ar" ? item.labelAr : item.labelEn}
                        render={<Link href={item.href} />}
                      >
                        <DynamicIcon name={item.icon} />
                        <span>{locale === "ar" ? item.labelAr : item.labelEn}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-2.5 rounded-md px-2 py-2 group-data-[collapsible=icon]:justify-center">
          <Avatar className="size-8 shrink-0">
            <AvatarImage src={currentUser?.avatarUrl} alt="" />
            <AvatarFallback>AZ</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
            <span className="truncate text-sm font-medium text-sidebar-foreground">
              {currentUser ? pick(locale, currentUser.name) : ""}
            </span>
            <span className="truncate text-xs text-sidebar-foreground/60">
              {currentUser ? pick(locale, currentUser.role) : ""}
            </span>
          </div>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:justify-center"
        >
          <DynamicIcon name="ArrowLeftRight" className="size-4 shrink-0" />
          <span className="group-data-[collapsible=icon]:hidden">{tNav("home")}</span>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
