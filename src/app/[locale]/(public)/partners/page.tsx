import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { RevealGroup } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import { partners } from "@/data";
import type { LocalizedText, Partner, PartnerTier } from "@/types";

const tierOrder: PartnerTier[] = ["strategic", "gold", "silver", "media", "academic"];

const tierLabels: Record<PartnerTier, LocalizedText> = {
  strategic: { ar: "الشركاء الاستراتيجيون", en: "Strategic Partners" },
  gold: { ar: "الرعاة الذهبيون", en: "Gold Sponsors" },
  silver: { ar: "الرعاة الفضيون", en: "Silver Sponsors" },
  media: { ar: "الشركاء الإعلاميون", en: "Media Partners" },
  academic: { ar: "الشركاء الأكاديميون", en: "Academic Partners" },
};

const tierDescriptions: Record<PartnerTier, LocalizedText> = {
  strategic: {
    ar: "شركاء يقدمون دعمًا استراتيجيًا طويل الأمد لمبادرات النادي وبرامجه الكبرى.",
    en: "Partners providing long-term strategic support for the club's initiatives and flagship programs.",
  },
  gold: {
    ar: "رعاة يدعمون المؤتمرات والمسابقات السنوية للنادي.",
    en: "Sponsors supporting the club's annual conferences and competitions.",
  },
  silver: {
    ar: "رعاة يقدمون دعمًا استشاريًا وموارد تدريبية للجان النادي.",
    en: "Sponsors providing advisory support and training resources to the club's committees.",
  },
  media: {
    ar: "شركاء يغطون فعاليات النادي وينشرون تقارير عن مبادراته.",
    en: "Partners covering the club's events and publishing reports on its initiatives.",
  },
  academic: {
    ar: "شركاء أكاديميون يدعمون المحتوى التدريبي والمراجع البحثية.",
    en: "Academic partners supporting training content and research references.",
  },
};

function groupByTier(list: Partner[]): Partial<Record<PartnerTier, Partner[]>> {
  return list.reduce<Partial<Record<PartnerTier, Partner[]>>>((acc, partner) => {
    const bucket = acc[partner.tier] ?? [];
    bucket.push(partner);
    acc[partner.tier] = bucket;
    return acc;
  }, {});
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tNav = await getTranslations("nav");

  const grouped = groupByTier(partners);

  const pageEyebrow: LocalizedText = { ar: "شركاؤنا", en: "Our Network" };
  const pageDescription: LocalizedText = {
    ar: "نفخر بشراكتنا مع مجموعة من الجهات الاستراتيجية والراعية والإعلامية والأكاديمية التي تسهم في دعم رسالة النادي ومبادراته التشغيلية.",
    en: "We are proud to partner with a range of strategic, sponsoring, media, and academic organizations that support the club's mission and operational initiatives.",
  };

  const ctaTitle: LocalizedText = { ar: "هل ترغب مؤسستكم في الشراكة معنا؟", en: "Would your organization like to partner with us?" };
  const ctaDescription: LocalizedText = {
    ar: "نرحب بالتواصل مع الجهات الراغبة في دعم مبادرات النادي أو رعاية فعالياته وبرامجه القادمة.",
    en: "We welcome inquiries from organizations interested in supporting the club's initiatives or sponsoring its upcoming events and programs.",
  };

  const heroImage = "";

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow={pick(locale, pageEyebrow)}
        title={tNav("partners")}
        description={pick(locale, pageDescription)}
        image={heroImage}
      />

      {/* Tier sections */}
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 py-16 sm:px-6 lg:px-8">
        {tierOrder.map((tier) => {
          const tierPartners = grouped[tier];
          if (!tierPartners || tierPartners.length === 0) return null;

          return (
            <section key={tier} className="flex flex-col gap-6">
              <SectionHeading title={pick(locale, tierLabels[tier])} description={pick(locale, tierDescriptions[tier])} />
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                <RevealGroup stagger={60}>
                  {tierPartners.map((partner) => (
                    <a
                      key={partner.id}
                      href={partner.website}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-col items-center gap-3 rounded-lg bg-card p-5 text-center transition-colors hover:border-gold-300 dark:hover:border-gold-600"
                    >
                      <div className="flex h-16 w-full items-center justify-center grayscale transition-all group-hover:grayscale-0">
                        <ImageOrPlaceholder
                          src={partner.logoUrl}
                          alt={partner.name}
                          width={120}
                          height={60}
                          icon="Building2"
                          className="h-10 w-auto object-contain"
                        />
                      </div>
                      <span className="text-sm font-medium text-foreground">{partner.name}</span>
                    </a>
                  ))}
                </RevealGroup>
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA */}
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-5 rounded-xl bg-card px-6 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
              <DynamicIcon name="Handshake" className="size-6" />
            </span>
            <h2 className="max-w-xl text-2xl font-bold text-foreground sm:text-3xl">{pick(locale, ctaTitle)}</h2>
            <p className="max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">{pick(locale, ctaDescription)}</p>
            <Button size="lg" className="h-11 bg-gold-500 px-8 text-brand-900 hover:bg-gold-400" render={<Link href="/contact" />}>
              {tNav("contact")}
              <DynamicIcon name="ArrowLeft" className="size-4 rtl:rotate-0 ltr:rotate-180" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
