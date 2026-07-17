import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/shared/page-hero";
import { StatusBadge } from "@/components/shared/status-badge";
import { NewsCard } from "@/components/public/news-card";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { RevealGroup } from "@/components/shared/reveal";
import { pick, formatShortDate } from "@/lib/localized";
import { newsArticles } from "@/data";

const copy = {
  title: { ar: "الأخبار", en: "News" },
  description: {
    ar: "آخر الأخبار والإعلانات والتحديثات من نادي عزم ولجانه ومشاريعه.",
    en: "The latest news, announcements, and updates from Azm Club, its committees, and its projects.",
  },
  featured: { ar: "خبر مميز", en: "Featured" },
};

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const sortedArticles = [...newsArticles].sort((a, b) =>
    a.publishDate < b.publishDate ? 1 : -1,
  );
  const featuredArticle =
    sortedArticles.find((a) => a.featured) ?? sortedArticles[0];
  const restArticles = sortedArticles.filter((a) => a.id !== featuredArticle?.id);
  const heroImage = "";

  return (
    <div className="flex flex-col">
      <PageHero title={pick(locale, copy.title)} description={pick(locale, copy.description)} image={heroImage} />

      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {featuredArticle && (
          <Link
            href={`/news/${featuredArticle.slug}`}
            className="group mb-10 grid grid-cols-1 overflow-hidden rounded-lg bg-card shadow-xs transition-shadow hover:shadow-md lg:grid-cols-2"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted lg:aspect-auto lg:min-h-[320px]">
              <ImageOrPlaceholder
                src={featuredArticle.coverImage}
                alt={pick(locale, featuredArticle.title)}
                fill
                priority
                icon="Newspaper"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <StatusBadge tone="info" label={pick(locale, copy.featured)} showIcon={false} />
                <span className="text-xs font-medium text-gold-600 dark:text-gold-400">
                  {pick(locale, featuredArticle.category)}
                </span>
              </div>
              <h2 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                {pick(locale, featuredArticle.title)}
              </h2>
              <p className="line-clamp-3 text-sm leading-6 text-muted-foreground sm:text-base">
                {pick(locale, featuredArticle.excerpt)}
              </p>
              <span className="text-xs text-muted-foreground">
                {formatShortDate(locale, featuredArticle.publishDate)}
              </span>
            </div>
          </Link>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <RevealGroup stagger={70}>
            {restArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </RevealGroup>
        </div>
      </div>
    </div>
  );
}
