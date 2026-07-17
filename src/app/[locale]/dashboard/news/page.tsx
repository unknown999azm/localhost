import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { pick } from "@/lib/localized";
import { newsArticles } from "@/data";
import { NewsTable } from "./news-table";

const copy = {
  eyebrow: { ar: "إدارة المحتوى", en: "Content Management" },
  title: { ar: "الأخبار", en: "News" },
  description: {
    ar: "قائمة بجميع المقالات الإخبارية للنادي مع تصنيفها وكاتبها وتاريخ نشرها وحالة التمييز.",
    en: "A list of all club news articles with their category, author, publish date, and featured status.",
  },
  newArticle: { ar: "مقال جديد", en: "New Article" },
};

export default async function DashboardNewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={pick(locale, copy.eyebrow)}
        title={pick(locale, copy.title)}
        description={pick(locale, copy.description)}
        actions={
          <Button>
            <DynamicIcon name="Plus" />
            {pick(locale, copy.newArticle)}
          </Button>
        }
      />

      <NewsTable articles={newsArticles} locale={locale} />
    </div>
  );
}
