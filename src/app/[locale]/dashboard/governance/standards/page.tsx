import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { pick } from "@/lib/localized";
import { governanceDocs } from "@/data";
import { StandardsTable } from "./standards-table";

const copy = {
  eyebrow: { ar: "الحوكمة والامتثال", en: "Governance & Compliance" },
  title: { ar: "المعايير", en: "Standards" },
  description: {
    ar: "المعايير المرجعية التي تحدد الحد الأدنى المطلوب من الجودة والشكل والالتزام في مخرجات النادي.",
    en: "The reference standards that define the minimum required quality, format, and consistency for the club's outputs.",
  },
};

export default async function GovernanceStandardsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const docs = governanceDocs.filter((doc) => doc.type === "standard");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
      />

      <StandardsTable docs={docs} locale={locale} />
    </div>
  );
}
