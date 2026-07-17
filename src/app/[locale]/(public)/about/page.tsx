import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatCard } from "@/components/shared/stat-card";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { HeroBackground } from "@/components/shared/hero-background";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { pick, formatDate } from "@/lib/localized";
import { clubStats, pillars, achievements } from "@/data";

const heroImage = "";

const heroCopy = {
  kicker: { ar: "عن النادي", en: "About the Club" },
  title: {
    ar: "نادي عزم — مكتب تشغيلي يديره طلاب، بمعايير مؤسسية",
    en: "Azm Club — a student-run operations office, built to institutional standards",
  },
  paragraph1: {
    ar: "انطلق نادي عزم من فكرة بسيطة: العمل الطلابي التطوعي يستحق أن يُدار بنفس الجدية والانضباط اللذين تُدار بهما المكاتب التشغيلية في المؤسسات الكبرى. اسم «عزم» يعكس الإرادة والتصميم اللذين يقود بهما أعضاؤنا مبادراتهم من الفكرة إلى التسليم، وقد تأسس النادي ليكون مساحة يتعلم فيها الطلاب كيف تُبنى الحوكمة، وتُقاس مؤشرات الأداء، وتُدار المشاريع باحترافية حقيقية — لا كنشاط جانبي، بل كتجربة عملية متكاملة تُحاكي بيئة العمل المؤسسي.",
    en: "Azm Club grew out of a simple idea: volunteer student work deserves the same rigor and discipline found in the operations offices of large institutions. The name \"Azm\" — Arabic for resolve and determination — reflects the drive our members bring to every initiative, from first idea to final delivery. The club was founded as a space where students learn, hands-on, how governance is built, how performance indicators are tracked, and how projects are managed with real professionalism — not as a side activity, but as an integrated experience that mirrors a genuine institutional workplace.",
  },
  paragraph2: {
    ar: "يعمل النادي اليوم عبر سبع لجان متخصصة تنسّق جهودها من خلال مكتب تشغيلي مركزي، مدعومة بلوحات مؤشرات أداء حية، وسياسات حوكمة موثّقة، ودورة مراجعة جودة وامتثال منتظمة. هذا النهج التشغيلي المنضبط هو ما يميز عزم عن الأندية التقليدية، ويجعل من كل عضو فيه ممارسًا حقيقيًا لإدارة المشاريع والعمليات، لا مجرد متطوع في فعالية عابرة.",
    en: "Today the club operates through seven specialized committees, coordinated by a central operations office, supported by live KPI dashboards, documented governance policies, and a recurring quality-and-compliance review cycle. This disciplined operating approach is what sets Azm apart from a typical student club — every member becomes a genuine practitioner of project and operations management, not just a volunteer at a one-off event.",
  },
};

const ctaCards = [
  {
    href: "/about/vision-mission" as const,
    icon: "Compass",
    title: { ar: "الرؤية والرسالة والقيم", en: "Vision, Mission & Values" },
    description: {
      ar: "تعرّف على الرؤية الاستراتيجية للنادي، ورسالته، والقيم التي توجّه قراراته اليومية.",
      en: "Learn about the club's strategic vision, its mission, and the values that guide its day-to-day decisions.",
    },
  },
  {
    href: "/about/structure" as const,
    icon: "Network",
    title: { ar: "الهيكل التنظيمي", en: "Organizational Structure" },
    description: {
      ar: "استكشف الهيكل الإداري للنادي، من مجلس الإدارة إلى اللجان التنفيذية.",
      en: "Explore the club's administrative structure, from the board down to the executive committees.",
    },
  },
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tCommon = await getTranslations("common");

  const recentAchievements = [...achievements]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-900">
        <HeroBackground image={heroImage} />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6 lg:px-8">
          <span className="rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold text-gold-300">
            {pick(locale, heroCopy.kicker)}
          </span>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl sm:leading-[1.2]">
            {pick(locale, heroCopy.title)}
          </h1>
          <div className="flex max-w-3xl flex-col gap-4 text-start">
            <p className="text-base leading-7 text-brand-100/80">{pick(locale, heroCopy.paragraph1)}</p>
            <p className="text-base leading-7 text-brand-100/80">{pick(locale, heroCopy.paragraph2)}</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <RevealGroup stagger={70}>
            {clubStats.map((stat) => (
              <StatCard key={stat.id} label={pick(locale, stat.label)} value={stat.value} icon={stat.icon} />
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            title={locale === "ar" ? "الركائز السبع التي نعمل عليها" : "The seven pillars we operate on"}
            description={
              locale === "ar"
                ? "فلسفة تشغيل متكاملة مستوحاة من أفضل ممارسات إدارة المكاتب التشغيلية المؤسسية."
                : "An integrated operating philosophy inspired by best practices in institutional operations-office management."
            }
            className="mx-auto mb-10 max-w-2xl"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <RevealGroup stagger={80}>
              {pillars.map((pillar) => (
                <div key={pillar.title.en} className="flex flex-col gap-3 rounded-lg bg-card p-5">
                  <span className="flex size-10 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                    <DynamicIcon name={pillar.icon} className="size-5" />
                  </span>
                  <h3 className="font-semibold text-foreground">{pick(locale, pillar.title)}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">{pick(locale, pillar.description)}</p>
                </div>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Milestones timeline */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          title={locale === "ar" ? "أبرز المحطات" : "Recent Milestones"}
          description={
            locale === "ar"
              ? "لمحة عن أحدث الإنجازات والتكريمات التي حصل عليها النادي."
              : "A look at the club's most recent achievements and recognitions."
          }
          className="mx-auto mb-12 max-w-2xl"
        />
        <ol className="relative flex flex-col gap-10 border-s-2 border-border ps-6 sm:ps-8">
          {recentAchievements.map((achievement, index) => (
            <li key={achievement.id} className="relative">
              <span className="absolute -start-[calc(1.5rem+7px)] top-1 flex size-4 items-center justify-center rounded-full border-2 border-gold-600 bg-background sm:-start-[calc(2rem+7px)] dark:border-gold-400">
                <span className="size-1.5 rounded-full bg-gold-600 dark:bg-gold-400" />
              </span>
              <Reveal delay={index * 90} className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:text-gold-400">
                    <DynamicIcon name={achievement.icon} className="size-4" />
                  </span>
                  <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
                    {formatDate(locale, achievement.date)}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground">{pick(locale, achievement.title)}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{pick(locale, achievement.description)}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA band */}
      <section className="bg-brand-900">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <h2 className="max-w-2xl text-2xl font-bold text-white sm:text-3xl">
              {locale === "ar" ? "تعرّف على النادي أكثر" : "Get to know the club further"}
            </h2>
            <p className="max-w-xl text-brand-100/80">
              {locale === "ar"
                ? "استكشف الرؤية والرسالة والهيكل التنظيمي للنادي بمزيد من التفصيل."
                : "Explore the club's vision, mission, and organizational structure in more detail."}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <RevealGroup stagger={100}>
              {ctaCards.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col gap-4 rounded-lg bg-white/5 p-6 transition-colors hover:bg-white/10"
                >
                  <span className="flex size-10 items-center justify-center rounded-md bg-gold-500/15 text-gold-300">
                    <DynamicIcon name={card.icon} className="size-5" />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-semibold text-white">{pick(locale, card.title)}</h3>
                    <p className="text-sm leading-6 text-brand-100/70">{pick(locale, card.description)}</p>
                  </div>
                  <span className="mt-auto flex items-center gap-1.5 text-sm font-medium text-gold-300">
                    {tCommon("learnMore")}
                    <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-0 ltr:rotate-180" />
                  </span>
                </Link>
              ))}
            </RevealGroup>
          </div>
          <div className="mt-10 flex justify-center">
            <Button size="lg" className="h-11 bg-gold-500 px-8 text-brand-900 hover:bg-gold-400" render={<Link href="/contact" />}>
              {locale === "ar" ? "انضم إلينا" : "Join Us"}
              <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-0 ltr:rotate-180" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
