import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { aboutLinks, moreNavLinks, primaryNavLinks } from "@/lib/nav-config";
import { siteContent } from "@/content/site-content";
import { pick } from "@/lib/localized";

const socialLinks = [
  { icon: "Twitter", href: siteContent.social.twitter },
  { icon: "Instagram", href: siteContent.social.instagram },
  { icon: "Linkedin", href: siteContent.social.linkedin },
  { icon: "Youtube", href: siteContent.social.youtube },
];

export function SiteFooter() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
              {pick(locale, siteContent.brand.nameShort).slice(0, 1)}
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight text-primary">
              {pick(locale, siteContent.brand.name)}
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-6 text-muted-foreground">{pick(locale, siteContent.footer.about)}</p>
          <div className="flex items-center gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.icon}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="shine-hover flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <DynamicIcon name={s.icon} className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold text-foreground">{pick(locale, siteContent.footer.quickLinks)}</span>
          {primaryNavLinks.map((link) => (
            <Link key={link.key} href={link.href} className="nav-shine w-fit text-sm text-muted-foreground hover:text-foreground">
              {t(link.key)}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold text-foreground">{pick(locale, siteContent.footer.resources)}</span>
          {[...aboutLinks, ...moreNavLinks].map((link) => (
            <Link key={link.key} href={link.href} className="nav-shine w-fit text-sm text-muted-foreground hover:text-foreground">
              {t(link.key)}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold text-foreground">{pick(locale, siteContent.footer.contactInfo)}</span>
          <a href={`mailto:${siteContent.contact.email}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <DynamicIcon name="Mail" className="size-4" />
            {siteContent.contact.email}
          </a>
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <DynamicIcon name="Phone" className="size-4" />
            {siteContent.contact.phone}
          </span>
          <span className="flex items-start gap-2 text-sm text-muted-foreground">
            <DynamicIcon name="MapPin" className="mt-0.5 size-4 shrink-0" />
            <span>{pick(locale, siteContent.contact.address)}</span>
          </span>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <span>
            © {year} {pick(locale, siteContent.brand.name)} — {pick(locale, siteContent.footer.rights)}
          </span>
          <span>{pick(locale, siteContent.footer.builtWith)}</span>
        </div>
      </div>
    </footer>
  );
}
