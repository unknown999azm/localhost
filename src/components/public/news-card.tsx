import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { NewsArticle } from "@/types";
import { pick, formatShortDate } from "@/lib/localized";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";

export function NewsCard({ article }: { article: NewsArticle }) {
  const locale = useLocale();

  return (
    <Link
      href={`/news/${article.slug}`}
      className="shine-hover group flex flex-col rounded-lg bg-card shadow-xs"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
        <ImageOrPlaceholder
          src={article.coverImage}
          alt={pick(locale, article.title)}
          fill
          icon="Newspaper"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(min-width: 1024px) 380px, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-gold-600 dark:text-gold-400">{pick(locale, article.category)}</span>
          <span>·</span>
          <span>{formatShortDate(locale, article.publishDate)}</span>
        </div>
        <h3 className="line-clamp-2 font-semibold text-foreground">{pick(locale, article.title)}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{pick(locale, article.excerpt)}</p>
      </div>
    </Link>
  );
}
