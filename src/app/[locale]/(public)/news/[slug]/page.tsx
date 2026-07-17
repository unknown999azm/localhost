import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageHero } from "@/components/shared/page-hero";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { NewsCard } from "@/components/public/news-card";
import { RevealGroup } from "@/components/shared/reveal";
import { pick, formatDate } from "@/lib/localized";
import { getNewsBySlug, getMemberById, newsArticles } from "@/data";

const copy = {
  back: { ar: "الأخبار", en: "News" },
  by: { ar: "بقلم", en: "By" },
  related: { ar: "أخبار ذات صلة", en: "Related Articles" },
};

export function generateStaticParams() {
  return newsArticles.map((n) => ({ slug: n.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = getNewsBySlug(slug);
  if (!article) {
    notFound();
  }

  const author = getMemberById(article.authorId);

  const contentParagraphs = pick(locale, article.content)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const relatedArticles = newsArticles
    .filter(
      (n) =>
        n.id !== article.id &&
        n.category.en === article.category.en,
    )
    .slice(0, 3);

  const heroImage = article.coverImage;

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow={pick(locale, article.category)}
        title={pick(locale, article.title)}
        image={heroImage}
        actions={
          <Link
            href="/news"
            className="flex w-fit items-center gap-1 text-xs font-medium text-white/80 transition-colors hover:text-white"
          >
            <DynamicIcon name="ArrowLeft" className="size-3.5 rtl:rotate-0 ltr:rotate-180" />
            {pick(locale, copy.back)}
          </Link>
        }
      />

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* Author + date */}
        <div className="flex items-center gap-3 border-b border-border pb-6">
          {author ? (
            <>
              <Avatar size="lg">
                <AvatarImage src={author.avatarUrl} alt={pick(locale, author.name)} />
                <AvatarFallback>{pick(locale, author.name).slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-foreground">
                  {pick(locale, copy.by)} {pick(locale, author.name)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {pick(locale, author.role)} · {formatDate(locale, article.publishDate)}
                </span>
              </div>
            </>
          ) : (
            <span className="text-xs text-muted-foreground">
              {formatDate(locale, article.publishDate)}
            </span>
          )}
        </div>

        {/* Excerpt */}
        <p className="text-lg leading-8 text-foreground/90">{pick(locale, article.excerpt)}</p>

        {/* Content */}
        <div className="flex flex-col gap-4">
          {contentParagraphs.map((paragraph, index) => (
            <p key={index} className="leading-7 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-border pt-6">
            <RevealGroup stagger={40}>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  #{tag}
                </span>
              ))}
            </RevealGroup>
          </div>
        )}
      </div>

      {/* Related articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-secondary/40 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title={pick(locale, copy.related)} className="mb-8" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <RevealGroup stagger={80}>
                {relatedArticles.map((related) => (
                  <NewsCard key={related.id} article={related} />
                ))}
              </RevealGroup>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
