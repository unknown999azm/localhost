import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/shared/page-hero";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { RevealGroup } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import { faqItems } from "@/data";
import type { LocalizedText } from "@/types";

const heroImage = "";

const pageCopy: { title: LocalizedText; description: LocalizedText } = {
  title: { ar: "أسئلة يتكرر طرحها", en: "Frequently asked questions" },
  description: {
    ar: "إجابات سريعة حول العضوية واللجان والمشاريع والحوكمة والفعاليات والتطوع والشراكات داخل نادي عزم.",
    en: "Quick answers about membership, committees, projects, governance, events, volunteering, and partnerships at Azm Club.",
  },
};

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tNav = await getTranslations("nav");

  // Group FAQ items by category, preserving the order categories first appear in the data.
  const categoryOrder: string[] = [];
  const grouped = new Map<string, typeof faqItems>();
  for (const item of faqItems) {
    const key = pick(locale, item.category);
    if (!grouped.has(key)) {
      grouped.set(key, []);
      categoryOrder.push(key);
    }
    grouped.get(key)!.push(item);
  }

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow={tNav("faq")}
        title={pick(locale, pageCopy.title)}
        description={pick(locale, pageCopy.description)}
        image={heroImage}
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10">
          <RevealGroup stagger={70}>
            {categoryOrder.map((category) => {
              const items = grouped.get(category)!;
              return (
                <div key={category} className="flex flex-col gap-3">
                  <h2 className="text-lg font-semibold text-foreground">{category}</h2>
                  <div className="rounded-lg bg-card px-5">
                    <Accordion>
                      {items.map((item) => (
                        <AccordionItem key={item.id} value={item.id}>
                          <AccordionTrigger>{pick(locale, item.question)}</AccordionTrigger>
                          <AccordionContent>
                            <p className="leading-6 text-muted-foreground">{pick(locale, item.answer)}</p>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </div>
              );
            })}
          </RevealGroup>
        </div>
      </section>
    </div>
  );
}
