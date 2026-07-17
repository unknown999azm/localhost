import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/shared/page-hero";
import { CommitteeCard } from "@/components/public/committee-card";
import { RevealGroup } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import { committees } from "@/data";

const heroImage = "";

const copy = {
  title: { ar: "لجاننا", en: "Our Committees" },
  description: {
    ar: "سبع لجان متخصصة تدير أعمال النادي التشغيلية والاستراتيجية، من الحوكمة والمشاريع إلى الجودة وتنمية المواهب.",
    en: "Seven specialized committees run the club's operational and strategic work, from governance and projects to quality and talent development.",
  },
};

export default async function CommitteesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
        image={heroImage}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RevealGroup stagger={80}>
            {committees.map((committee) => (
              <CommitteeCard key={committee.id} committee={committee} />
            ))}
          </RevealGroup>
        </div>
      </div>
    </>
  );
}
