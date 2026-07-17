import type { ReactNode } from "react";
import { HeroBackground } from "@/components/shared/hero-background";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  actions?: ReactNode;
}

/**
 * Standard top-of-page hero banner for public pages that don't have a
 * bespoke hero layout. Always renders — falls back to the CSS dot-grid
 * treatment via HeroBackground when no `image` is set.
 */
export function PageHero({ eyebrow, title, description, image, actions }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-900">
      <HeroBackground image={image} />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-6 lg:px-8 sm:py-20">
        {eyebrow && (
          <span className="rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-300">
            {eyebrow}
          </span>
        )}
        <h1 className="text-glow font-heading max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-sm leading-7 text-brand-100/80 sm:text-base">{description}</p>
        )}
        {actions && <div className="mt-2">{actions}</div>}
      </div>
    </section>
  );
}
