import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { pick } from "@/lib/localized";
import { governanceDocs } from "@/data";
import { PoliciesTable } from "./policies-table";

const copy = {
  eyebrow: { ar: "الحوكمة والامتثال", en: "Governance & Compliance" },
  title: { ar: "السياسات", en: "Policies" },
  description: {
    ar: "السياسات الرسمية المعتمدة التي تحدد المبادئ العامة والقواعد الملزمة لعمل النادي ولجانه.",
    en: "The club's approved governing policies that set out the overarching principles and binding rules for the club and its committees.",
  },
};

export default async function GovernancePoliciesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const docs = governanceDocs.filter((doc) => doc.type === "policy");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
      />

      <PoliciesTable docs={docs} locale={locale} />
    </div>
  );
}
