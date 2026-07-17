"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { aboutLinks, moreNavLinks, primaryNavLinks } from "@/lib/nav-config";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { siteContent } from "@/content/site-content";
import { pick } from "@/lib/localized";

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const brandName = pick(locale, siteContent.brand.name);
  const brandNameShort = pick(locale, siteContent.brand.nameShort);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="glass-panel sticky top-0 z-40 border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
            {brandNameShort.slice(0, 1)}
          </span>
          <span className="hidden font-heading text-lg font-semibold tracking-tight text-primary sm:inline">
            {brandName}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {primaryNavLinks.map((link) =>
            link.key === "home" ? null : (
              <Link
                key={link.key}
                href={link.href}
                className={cn(
                  "nav-shine rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive(link.href) && "bg-accent text-accent-foreground",
                )}
              >
                {t(link.key)}
              </Link>
            ),
          )}

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className={cn(
                    "gap-1 px-3 text-sm font-medium text-muted-foreground",
                    isActive("/about") && "bg-accent text-accent-foreground",
                  )}
                />
              }
            >
              {t("about")}
              <DynamicIcon name="ChevronDown" className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {aboutLinks.map((link) => (
                <DropdownMenuItem key={link.key} render={<Link href={link.href} />}>
                  {t(link.key)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" className="gap-1 px-3 text-sm font-medium text-muted-foreground" />}
            >
              {t("menu")}
              <DynamicIcon name="ChevronDown" className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {moreNavLinks.map((link) => (
                <DropdownMenuItem key={link.key} render={<Link href={link.href} />}>
                  {t(link.key)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1.5 md:flex">
            <Button variant="ghost" className="text-sm" render={<Link href="/contact" />}>
              {t("contact")}
            </Button>
            <Button className="text-sm" render={<Link href="/dashboard" />}>
              {t("dashboard")}
            </Button>
          </div>
          <LocaleSwitcher />
          <ThemeToggle />

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("menu")} />}
            >
              <DynamicIcon name="Menu" className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>{brandName}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {primaryNavLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "nav-shine rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent",
                      isActive(link.href) && "bg-accent",
                    )}
                  >
                    {t(link.key)}
                  </Link>
                ))}
                <div className="my-2 border-t border-border" />
                {aboutLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="nav-shine rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
                  >
                    {t(link.key)}
                  </Link>
                ))}
                <div className="my-2 border-t border-border" />
                {moreNavLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="nav-shine rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
                  >
                    {t(link.key)}
                  </Link>
                ))}
                <div className="my-2 border-t border-border" />
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="nav-shine rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
                >
                  {t("contact")}
                </Link>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="shine-hover mt-2 rounded-md bg-primary px-3 py-2.5 text-center text-sm font-medium text-primary-foreground"
                >
                  {t("dashboard")}
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
