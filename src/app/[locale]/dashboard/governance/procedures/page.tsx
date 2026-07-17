import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { pick } from "@/lib/localized";
import { governanceDocs } from "@/data";
import { ProceduresTable } from "./procedures-table";

const copy = {
  eyebrow: { ar: "الحوكمة والامتثال", en: "Governance & Compliance" },
  title: { ar: "الإجراءات", en: "Procedures" },
  description: {
    ar: "الإجراءات التشغيلية التفصيلية التي توضح خطوات تنفيذ الأعمال اليومية والامتثال للسياسات المعتمدة.",
    en: "The detailed operating procedures that outline the step-by-step actions for day-to-day work and compliance with approved policies.",
  },
};

export default async function GovernanceProceduresPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const docs = governanceDocs.filter((doc) => doc.type === "procedure");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
      />

      <ProceduresTable docs={docs} locale={locale} />
    </div>
  );
}
