import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { pick } from "@/lib/localized";
import { orgChart, committees, getMemberById } from "@/data";

const heroImage = "";

const intro = {
  ar: "خارطة عالية الدقة لنموذج حوكمة نادي عزم. يضمن هيكلنا إشرافًا استراتيجيًا، وتميزًا تشغيليًا، وخبرة متخصصة في كل مجال عبر تدفق هرمي متعدد الطبقات.",
  en: "A high-fidelity mapping of the Azm Club governance model. Our structure ensures strategic oversight, operational excellence, and specialized domain expertise through a multi-layered hierarchical flow.",
};

const eyebrowCopy = { ar: "الإطار المؤسسي", en: "Institutional Framework" };
const tier1Label = { ar: "الحوكمة العليا", en: "Supreme Governance" };
const tier2Label = { ar: "المستوى الإداري", en: "Directorate Level" };
const tier2Desc = {
  ar: "تنفيذ مركزي للمبادرات الاستراتيجية وإدارة تشغيل النادي يوميًا.",
  en: "Centralized execution of strategic initiatives and day-to-day club operations.",
};
const standingCommitteeLabel = { ar: "لجنة دائمة", en: "Standing Committee" };
const philosophyTitle = { ar: "فلسفة الحوكمة", en: "Governance Philosophy" };
const philosophyBody = {
  ar: "يقوم نموذجنا التنظيمي على مبدأ ‘التفريع’ — تُتَّخذ القرارات عند أقرب مستوى مناسب لحلها. هذا يضمن أن يحافظ المجلس التنفيذي على الرؤية العامة بينما تقود اللجان الابتكار المتخصص في مجالها.",
  en: "Our organizational model is predicated on 'Subsidiarity' — decisions are made at the most immediate level consistent with their resolution. This ensures the Executive Board maintains vision while committees drive specialized innovation.",
};
const credentialsTitle = { ar: "اعتماد موثّق", en: "Verified Credentials" };
const credentialsBody = {
  ar: "جميع المناصب التنفيذية مصادَق عليها من الجهة الجامعية المشرفة وموثّقة في سجل النادي المؤسسي.",
  en: "All executive positions are ratified by the university governing body and documented in the club's institutional record.",
};

export default async function OrgStructurePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("nav");
  const tCommon = await getTranslations("common");

  const president = orgChart.find((n) => n.parentId === orgChart.find((r) => r.parentId === null)?.id);
  const vp = president ? orgChart.find((n) => n.parentId === president.id && n.id !== president.id) : undefined;
  // Executive board = president + VP as role rows
  const boardRows = [president, vp].filter((n): n is NonNullable<typeof n> => Boolean(n));

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow={pick(locale, eyebrowCopy)}
        title={t("structure")}
        description={pick(locale, intro)}
        image={heroImage}
      />

      <section className="bg-secondary/40 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center">
          {/* Tier 1: Executive Board */}
          <Reveal className="glass-card w-full max-w-[320px] rounded-xl border-t-2 border-t-gold-500 p-6 text-center">
            <span className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-gold-500/10 text-gold-500">
              <DynamicIcon name="ShieldCheck" className="size-6" />
            </span>
            <h3 className="font-heading text-lg font-semibold text-gold-500">
              {pick(locale, { ar: "المجلس التنفيذي", en: "Executive Board" })}
            </h3>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              {pick(locale, tier1Label)}
            </p>
            <div className="flex flex-col gap-2 border-t border-border pt-4 text-start">
              {boardRows.map((node, index) => {
                const member = node.memberId ? getMemberById(node.memberId) : undefined;
                return (
                  <div key={node.id} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{member ? pick(locale, member.name) : pick(locale, node.title)}</span>
                    <span className="font-mono text-xs text-gold-500">{`AZM-0${index + 1}`}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="connector-line h-14 w-px" />

          {/* Tier 2: Operations Office */}
          <Reveal delay={120} className="glass-card w-full max-w-[280px] rounded-xl p-6 text-center transition-colors hover:bg-accent/40">
            <DynamicIcon name="Settings2" className="mx-auto mb-2 size-6 text-muted-foreground" />
            <h4 className="font-heading text-base font-semibold text-foreground">
              {pick(locale, { ar: "المكتب التشغيلي", en: "Operations Office" })}
            </h4>
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              {pick(locale, tier2Label)}
            </p>
            <div className="mx-auto mb-3 h-0.5 w-8 bg-gold-500" />
            <p className="text-sm text-muted-foreground">{pick(locale, tier2Desc)}</p>
          </Reveal>

          {/* Split connectors */}
          <div className="relative flex w-full flex-col items-center">
            <div className="connector-line h-10 w-px" />
            <div className="h-px w-[70%] bg-border" />
            <div className="flex w-[70%] justify-between">
              <div className="connector-line h-10 w-px" />
              <div className="connector-line h-10 w-px" />
            </div>
          </div>

          {/* Tier 3: Standing committees */}
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <RevealGroup stagger={80}>
              {committees.map((committee) => (
                <Link
                  key={committee.id}
                  href={`/committees/${committee.slug}`}
                  className="glass-card flex flex-col gap-3 rounded-xl p-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex size-9 items-center justify-center rounded-md text-white"
                      style={{ backgroundColor: `var(--chart-${committee.chartSlot})` }}
                    >
                      <DynamicIcon name={committee.icon} className="size-4.5" />
                    </span>
                    <div>
                      <h5 className="font-heading text-sm font-semibold text-foreground">
                        {pick(locale, committee.shortName)}
                      </h5>
                      <p className="text-[10px] font-medium uppercase tracking-tight text-muted-foreground">
                        {pick(locale, standingCommitteeLabel)}
                      </p>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-1.5">
                    {committee.goals.slice(0, 2).map((goal, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                        <DynamicIcon name="CircleCheck" className="mt-0.5 size-3 shrink-0 text-gold-500" />
                        <span className="line-clamp-1">{pick(locale, goal)}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </RevealGroup>
          </div>
        </div>

        {/* Bento grid */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-12">
          <Reveal className="col-span-1 md:col-span-8" direction="x">
          <div className="glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-8">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{ background: "radial-gradient(circle at 10% 20%, rgba(255,212,115,0.15) 0%, transparent 50%)" }}
            />
            <div className="relative z-10">
              <h3 className="font-heading mb-3 text-xl font-semibold text-gold-500">{pick(locale, philosophyTitle)}</h3>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">{pick(locale, philosophyBody)}</p>
            </div>
            <div className="relative z-10 mt-6 flex gap-4">
              <div className="flex-1 rounded-lg bg-secondary/40 p-4">
                <div className="font-heading mb-1 text-2xl font-semibold text-gold-500">98%</div>
                <div className="text-xs uppercase text-muted-foreground">
                  {pick(locale, { ar: "نسبة الكفاءة", en: "Efficiency Rating" })}
                </div>
              </div>
              <div className="flex-1 rounded-lg bg-secondary/40 p-4">
                <div className="font-heading mb-1 text-2xl font-semibold text-gold-500">24h</div>
                <div className="text-xs uppercase text-muted-foreground">
                  {pick(locale, { ar: "زمن الاستجابة", en: "Response SLA" })}
                </div>
              </div>
            </div>
          </div>
          </Reveal>

          <Reveal className="col-span-1 md:col-span-4" direction="x" delay={150}>
          <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-gold-500 p-8 text-center text-brand-900">
            <DynamicIcon name="BadgeCheck" className="mb-3 size-11" />
            <h4 className="font-heading mb-2 text-lg font-semibold">{pick(locale, credentialsTitle)}</h4>
            <p className="mb-6 text-sm opacity-90">{pick(locale, credentialsBody)}</p>
            <Button variant="outline" className="w-full bg-brand-900 text-white hover:bg-brand-800" render={<Link href="/about" />}>
              {tCommon("learnMore")}
            </Button>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
