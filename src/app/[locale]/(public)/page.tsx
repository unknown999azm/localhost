import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { CommitteeCard } from "@/components/public/committee-card";
import { EventCard } from "@/components/public/event-card";
import { NewsCard } from "@/components/public/news-card";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { FeaturedProjectsCarousel } from "@/components/public/featured-projects-carousel";
import { HeroBackground } from "@/components/shared/hero-background";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import { siteContent } from "@/content/site-content";
import { clubStats, pillars, committees, projects, events, newsArticles, partners } from "@/data";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const home = siteContent.home;
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");

  const featuredProjects = projects.filter((p) => p.isFeatured).slice(0, 3);
  const upcomingEvents = events.filter((e) => e.status === "upcoming").slice(0, 3);
  const latestNews = [...newsArticles].sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1)).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-900">
        <HeroBackground image={home.heroImage} />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-24 sm:px-6 lg:px-8">
          <div className="flex max-w-3xl flex-col items-center gap-6 p-8 text-center sm:p-12">
            <h1 className="text-glow font-heading animate-fade-in-right max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.15]">
              {pick(locale, home.heroTitle)}
            </h1>
            <Reveal delay={200}>
              <p className="max-w-2xl text-base leading-7 text-brand-100/80 sm:text-lg">{pick(locale, home.heroSubtitle)}</p>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="h-11 bg-gold-500 px-6 text-brand-900 hover:bg-gold-400" render={<Link href="/projects" />}>
                  {pick(locale, home.ctaPrimary)}
                  <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-0 ltr:rotate-180" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 border-white/20 bg-white/5 px-6 text-white hover:bg-white/10"
                  render={<Link href="/about" />}
                >
                  {pick(locale, home.ctaSecondary)}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-white/[0.03]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-3 lg:grid-cols-6 lg:px-8">
            <RevealGroup stagger={70}>
              {clubStats.map((stat) => (
                <div key={stat.id} className="flex flex-col items-center gap-1 text-center">
                  <span className="font-heading font-mono text-2xl font-bold tabular-nums text-gold-300">{stat.value}</span>
                  <span className="text-xs text-brand-100/70">{pick(locale, stat.label)}</span>
                </div>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <RevealGroup stagger={100}>
          {[
            {
              icon: "Users",
              label: { ar: "أعضاء نشطون", en: "Active Members" },
              value: "500+",
              trendIcon: "TrendingUp",
              trendTone: "text-status-good",
              note: { ar: "نمو ثابت هذا الفصل الدراسي", en: "Steady growth this semester" },
            },
            {
              icon: "Rocket",
              label: { ar: "مشاريع استراتيجية", en: "Strategic Projects" },
              value: "42",
              trendIcon: "RefreshCw",
              trendTone: "text-gold-500",
              note: { ar: "5 مشاريع قيد المراجعة الحوكمية", en: "5 under governance review" },
            },
            {
              icon: "Globe",
              label: { ar: "الأثر المؤسسي", en: "Institutional Impact" },
              value: "94.2%",
              trendIcon: "BadgeCheck",
              trendTone: "text-gold-500",
              note: { ar: "تصنيف امتياز معتمد", en: "Certified excellence rating" },
            },
          ].map((stat) => (
            <div key={stat.value} className="card-inner-shadow rounded-xl bg-card p-6">
              <div className="mb-3 flex items-start justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {pick(locale, stat.label)}
                </span>
                <DynamicIcon name={stat.icon} className="size-5 text-gold-500" />
              </div>
              <div className="font-heading text-4xl font-semibold tabular-nums text-gold-500">{stat.value}</div>
              <div className="mt-2 flex items-center gap-1.5">
                <DynamicIcon name={stat.trendIcon} className={`size-3.5 ${stat.trendTone}`} />
                <span className="font-mono text-xs text-muted-foreground">{pick(locale, stat.note)}</span>
              </div>
            </div>
          ))}
          </RevealGroup>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          title={pick(locale, home.pillarsTitle)}
          description={pick(locale, home.pillarsSubtitle)}
          className="mx-auto mb-10 max-w-2xl"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RevealGroup stagger={80}>
            {pillars.map((pillar) => (
              <div key={pillar.title.en} className="glass-card flex flex-col gap-3 rounded-xl p-5">
                <span className="flex size-10 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                  <DynamicIcon name={pillar.icon} className="size-5" />
                </span>
                <h3 className="font-heading font-semibold text-foreground">{pick(locale, pillar.title)}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{pick(locale, pillar.description)}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={pick(locale, home.featuredProjects)}
            actions={
              <Button variant="outline" render={<Link href="/projects" />}>
                {tCommon("viewAll")}
              </Button>
            }
            className="mb-8"
          />
          <FeaturedProjectsCarousel projects={featuredProjects} />
        </div>
      </section>

      {/* Committees */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title={pick(locale, home.committeesTitle)}
          description={pick(locale, home.committeesSubtitle)}
          actions={
            <Button variant="outline" render={<Link href="/committees" />}>
              {tCommon("viewAll")}
            </Button>
          }
          className="mb-8"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RevealGroup stagger={80}>
            {committees.slice(0, 4).map((committee) => (
              <CommitteeCard key={committee.id} committee={committee} />
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Events + News */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-6">
            <SectionHeading
              title={pick(locale, home.upcomingEvents)}
              actions={
                <Button variant="ghost" size="sm" render={<Link href="/events" />}>
                  {tCommon("viewAll")}
                </Button>
              }
            />
            <div className="flex flex-col gap-4">
              <RevealGroup stagger={70}>
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </RevealGroup>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <SectionHeading
              title={pick(locale, home.latestNews)}
              actions={
                <Button variant="ghost" size="sm" render={<Link href="/news" />}>
                  {tCommon("viewAll")}
                </Button>
              }
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <RevealGroup stagger={70}>
                {latestNews.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </RevealGroup>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading align="center" title={pick(locale, home.partnersTitle)} className="mx-auto mb-10 max-w-2xl" />
        <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
          <RevealGroup stagger={50}>
            {partners.slice(0, 10).map((partner) => (
              <div
                key={partner.id}
                className="flex items-center justify-center rounded-lg bg-card p-4 grayscale transition-all hover:grayscale-0"
              >
                <ImageOrPlaceholder
                  src={partner.logoUrl}
                  alt={partner.name}
                  width={120}
                  height={60}
                  icon="Building2"
                  className="h-10 w-auto object-contain"
                />
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Vision preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row">
          <Reveal direction="x" className="flex flex-1 flex-col gap-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">
              {pick(locale, { ar: "الرؤية التأسيسية", en: "Foundational Vision" })}
            </span>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-4xl">
              {pick(locale, {
                ar: "دقة في القيادة. نزاهة مؤسسية.",
                en: "Precision in Leadership. Institutional Integrity.",
              })}
            </h2>
            <p className="text-base leading-7 text-muted-foreground">
              {pick(locale, {
                ar: "نادي عزم ليس مجرد نادٍ طلابي؛ بل حاضنة تنفيذية للجيل القادم من القادة الأكاديميين والتشغيليين. نعمل بمعيار تميز يحترم إرث العمل الطلابي بينما يدفع بقوة نحو آفاق تقنية وثقافية جديدة.",
                en: "Azm Club is not merely a student club; it is an executive incubator for the next generation of academic and operational leaders. We operate with a standard of excellence that honors the tradition of student work while aggressively pursuing new technical and cultural frontiers.",
              })}
            </p>
            <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-600 dark:text-gold-400">
                  <DynamicIcon name="Gavel" className="size-4.5" />
                </span>
                <div>
                  <h4 className="font-heading text-sm font-semibold text-foreground">
                    {pick(locale, { ar: "حوكمة صارمة", en: "Strict Governance" })}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {pick(locale, {
                      ar: "قرارات مبنية على البيانات ومجلس من المراجعين النظراء.",
                      en: "Decisions driven by data and a council of peer reviewers.",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-600 dark:text-gold-400">
                  <DynamicIcon name="Lightbulb" className="size-4.5" />
                </span>
                <div>
                  <h4 className="font-heading text-sm font-semibold text-foreground">
                    {pick(locale, { ar: "امتداد الابتكار", en: "Innovative Reach" })}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {pick(locale, {
                      ar: "وصول مباشر لأبحاث وتمويل رائدين في القطاع.",
                      en: "Direct access to industry-leading research and funding.",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal direction="x" delay={150} className="relative w-full flex-1">
            <div className="pointer-events-none absolute -inset-4 rounded-2xl bg-gold-500/5 blur-2xl" />
            <div className="glass-panel relative aspect-square overflow-hidden rounded-xl sm:aspect-video lg:aspect-square">
              <ImageOrPlaceholder
                alt={pick(locale, { ar: "الرؤية التأسيسية", en: "Foundational Vision" })}
                fill
                icon="Landmark"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-brand-900">
        <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading max-w-2xl text-2xl font-bold text-white sm:text-3xl">{pick(locale, home.ctaBandTitle)}</h2>
          <p className="max-w-xl text-brand-100/80">{pick(locale, home.ctaBandSubtitle)}</p>
          <Button size="lg" className="h-11 bg-gold-500 px-8 text-brand-900 hover:bg-gold-400" render={<Link href="/contact" />}>
            {tNav("joinUs")}
            <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-0 ltr:rotate-180" />
          </Button>
        </Reveal>
      </section>
    </div>
  );
}
