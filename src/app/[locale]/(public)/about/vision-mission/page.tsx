import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { HeroBackground } from "@/components/shared/hero-background";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import type { LocalizedText } from "@/types";

interface CoreValue {
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

const heroImage = "";

const vision: LocalizedText = {
  ar: "أن نكون النموذج الطلابي الرائد في التميز التشغيلي والحوكمة المؤسسية، حيث يُدار العمل التطوعي بعقلية مكتب إدارة احترافي يُخرّج قادة قادرين على صنع الأثر بمعايير عالمية.",
  en: "To be the leading student model of operational excellence and institutional governance — where volunteer work is run with the discipline of a professional operations office, developing leaders who create impact by global standards.",
};

const mission: LocalizedText = {
  ar: "يعمل نادي عزم وفق منظومة حوكمة واضحة تربط الأهداف الاستراتيجية بمؤشرات أداء قابلة للقياس، ويدير مشاريعه ولجانه بمنهجيات إدارة مشاريع احترافية من التخطيط حتى الإغلاق. نستثمر في تطوير قدرات أعضائنا القيادية والتشغيلية عبر برامج تدريب وتوجيه مستمرة، ونلتزم بمعايير الجودة والامتثال في كل قرار وممارسة، لنحوّل الجهد التطوعي إلى قيمة مؤسسية مستدامة.",
  en: "Azm Club operates through a clear governance framework that links strategic goals to measurable performance indicators, and manages its projects and committees using professional project-management methodologies from planning through closeout. We invest in developing our members' leadership and operational capabilities through continuous training and mentorship programs, and we uphold quality and compliance standards in every decision and practice — turning volunteer effort into sustainable institutional value.",
};

interface MissionPillar {
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

const missionPillars: MissionPillar[] = [
  {
    icon: "Blocks",
    title: { ar: "تصميم منهجي", en: "Systematic Design" },
    description: {
      ar: "نطبّق أطرًا صارمة تضمن الاتساق عبر جميع عمليات النادي ولجانه ومشاريعه.",
      en: "We implement rigorous frameworks that ensure consistency across all club operations, committees, and projects.",
    },
  },
  {
    icon: "Network",
    title: { ar: "تآزر النخبة", en: "Elite Synergy" },
    description: {
      ar: "نُنشئ منظومة مترابطة يستثمر فيها أفضل الأعضاء موارد مشتركة لتحقيق نمو مؤسسي.",
      en: "We foster an interconnected ecosystem where our brightest members leverage shared resources for institutional growth.",
    },
  },
  {
    icon: "Gauge",
    title: { ar: "دقة تشغيلية", en: "Operational Precision" },
    description: {
      ar: "نستخدم مؤشرات أداء حية وتحليلات دقيقة لإدارة الحوكمة وضمان استدامة النادي.",
      en: "We use live performance indicators and precise analytics to manage governance and future-proof the club.",
    },
  },
];

const coreValues: CoreValue[] = [
  {
    icon: "Trophy",
    title: { ar: "التميز", en: "Excellence" },
    description: {
      ar: "نسعى لأعلى معايير الجودة في كل مشروع ومبادرة، ولا نقبل بالمتوسط بديلاً عن الأفضل.",
      en: "We pursue the highest quality standards in every project and initiative, never settling for average over excellent.",
    },
  },
  {
    icon: "Eye",
    title: { ar: "الشفافية", en: "Transparency" },
    description: {
      ar: "نُشارك بياناتنا ومؤشراتنا وقراراتنا بوضوح مع جميع الأعضاء وأصحاب المصلحة.",
      en: "We share our data, indicators, and decisions openly with all members and stakeholders.",
    },
  },
  {
    icon: "ShieldCheck",
    title: { ar: "المساءلة", en: "Accountability" },
    description: {
      ar: "كل مسؤولية مرتبطة بمالك واضح ومؤشر أداء يُقاس ويُراجع بانتظام.",
      en: "Every responsibility is tied to a clear owner and a performance indicator that is measured and reviewed regularly.",
    },
  },
  {
    icon: "Users",
    title: { ar: "التعاون", en: "Collaboration" },
    description: {
      ar: "نؤمن بأن الأثر الحقيقي يُصنع عبر فرق متكاملة تعمل بروح الفريق الواحد.",
      en: "We believe real impact is created through integrated teams working with one team spirit.",
    },
  },
  {
    icon: "TrendingUp",
    title: { ar: "التحسين المستمر", en: "Continuous Improvement" },
    description: {
      ar: "نراجع أداءنا باستمرار ونتعلم من كل مشروع لنرتقي بممارساتنا التشغيلية.",
      en: "We continuously review our performance and learn from every project to elevate our operating practices.",
    },
  },
  {
    icon: "HeartHandshake",
    title: { ar: "النزاهة", en: "Integrity" },
    description: {
      ar: "نلتزم بالصدق والأمانة في تعاملاتنا وقراراتنا، ونضع القيم فوق المصالح الشخصية.",
      en: "We commit to honesty and integrity in our dealings and decisions, placing values above personal interest.",
    },
  },
];

export default async function VisionMissionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tNav = await getTranslations("nav");
  const tCommon = await getTranslations("common");

  return (
    <div className="flex flex-col">
      {/* Hero — vision quote */}
      <section className="relative overflow-hidden bg-brand-900">
        <HeroBackground image={heroImage} />
        <Reveal className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-4 py-24 text-center sm:px-6 lg:px-8">
          <span className="flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <DynamicIcon name="Telescope" className="size-3.5" />
            {pick(locale, { ar: "رؤيتنا", en: "Our Vision" })}
          </span>
          <h1 className="text-glow font-heading max-w-3xl text-2xl font-bold leading-[1.5] tracking-tight text-white sm:text-4xl sm:leading-[1.45]">
            {pick(locale, vision)}
          </h1>
          <div className="h-px w-16 bg-gold-500/60" />
          <div>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-white/20 bg-white/5 px-6 text-white hover:bg-white/10"
              render={<Link href="/about" />}
            >
              {tNav("aboutOverview")}
            </Button>
          </div>
        </Reveal>
      </section>

      {/* Mission — open pillar section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <span className="flex items-center gap-2 text-gold-600 dark:text-gold-400">
            <DynamicIcon name="Target" className="size-4.5" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              {pick(locale, { ar: "رسالتنا", en: "Our Mission" })}
            </span>
          </span>
          <h2 className="font-heading max-w-2xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {pick(locale, { ar: "صناعة أثر مؤسسي ممنهج", en: "Architecting Institutional Impact" })}
          </h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">{pick(locale, mission)}</p>
        </div>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <RevealGroup stagger={100}>
            {missionPillars.map((pillar, index) => (
              <div key={pillar.title.en} className="flex flex-col items-start gap-4">
                <span className="flex size-14 items-center justify-center rounded-xl text-gold-500">
                  <DynamicIcon name={pillar.icon} className="size-6" />
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-heading text-lg font-semibold text-foreground">{pick(locale, pillar.title)}</h3>
                </div>
                <p className="text-sm leading-7 text-muted-foreground">{pick(locale, pillar.description)}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            title={pick(locale, { ar: "قيمنا الجوهرية", en: "Our Core Values" })}
            description={pick(locale, {
              ar: "المبادئ التي تحكم سلوكنا وقراراتنا في كل لجنة ومشروع وفعالية",
              en: "The principles that govern our behavior and decisions across every committee, project, and event",
            })}
            className="mx-auto mb-10 max-w-2xl"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <RevealGroup stagger={70}>
              {coreValues.map((value, index) => (
                <div key={value.title.en} className="glass-card flex flex-col gap-4 rounded-xl p-6">
                  <div className="flex items-start justify-between">
                    <DynamicIcon name={value.icon} className="size-8 text-gold-500" />
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(index + 1).padStart(2, "0")} / {String(coreValues.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading mb-1.5 font-semibold text-foreground">{pick(locale, value.title)}</h3>
                    <p className="text-sm leading-6 text-muted-foreground">{pick(locale, value.description)}</p>
                  </div>
                </div>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-brand-900">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading max-w-2xl text-2xl font-bold text-white sm:text-3xl">
            {pick(locale, {
              ar: "هل تريد أن تكون جزءًا من منظومة تعمل بهذه القيم؟",
              en: "Want to be part of a system that operates by these values?",
            })}
          </h2>
          <p className="max-w-xl text-brand-100/80">
            {pick(locale, {
              ar: "استكشف لجاننا ومشاريعنا، أو انضم إلينا وابدأ رحلتك القيادية.",
              en: "Explore our committees and projects, or join us and start your leadership journey.",
            })}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="h-11 bg-gold-500 px-8 text-brand-900 hover:bg-gold-400" render={<Link href="/contact" />}>
              {tNav("joinUs")}
              <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-0 ltr:rotate-180" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-white/20 bg-white/5 px-8 text-white hover:bg-white/10"
              render={<Link href="/committees" />}
            >
              {tCommon("viewAll")}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
