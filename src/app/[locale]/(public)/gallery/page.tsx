"use client";

import { useMemo, useState } from "react";
import { useLocale } from "next-intl";
import { PageHero } from "@/components/shared/page-hero";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { ImageOrPlaceholder } from "@/components/shared/image-or-placeholder";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { RevealGroup } from "@/components/shared/reveal";
import { pick, formatShortDate } from "@/lib/localized";
import { galleryAlbums, galleryItems } from "@/data";
import type { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

const heroImage = "";

const pageCopy = {
  eyebrow: { ar: "الوسائط", en: "Media" },
  title: { ar: "معرض الصور والفيديو", en: "Photo & Video Gallery" },
  description: {
    ar: "لقطات من فعاليات النادي وورش العمل والمناسبات التي توثق مسيرتنا وإنجازات أعضائنا.",
    en: "Snapshots from club events, workshops, and milestones documenting our journey and member achievements.",
  },
  all: { ar: "الكل", en: "All" },
  empty: { ar: "لا توجد عناصر في هذا الألبوم حاليًا.", en: "No items in this album yet." },
};

export default function GalleryPage() {
  const locale = useLocale();
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (!selectedAlbum) return galleryItems;
    return galleryItems.filter((item) => item.album.ar === selectedAlbum);
  }, [selectedAlbum]);

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow={pick(locale, pageCopy.eyebrow)}
        title={pick(locale, pageCopy.title)}
        description={pick(locale, pageCopy.description)}
        image={heroImage}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Filter chips */}
        <div className="mb-8 flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={selectedAlbum === null ? "default" : "outline"}
            className={cn(
              "h-8 rounded-full px-4",
              selectedAlbum === null && "bg-gold-500 text-brand-900 hover:bg-gold-400 dark:bg-gold-500 dark:hover:bg-gold-400",
            )}
            onClick={() => setSelectedAlbum(null)}
          >
            {pick(locale, pageCopy.all)}
          </Button>
          <RevealGroup stagger={40}>
            {galleryAlbums.map((album) => (
              <Button
                key={album.ar}
                type="button"
                size="sm"
                variant={selectedAlbum === album.ar ? "default" : "outline"}
                className={cn(
                  "h-8 rounded-full px-4",
                  selectedAlbum === album.ar &&
                    "bg-gold-500 text-brand-900 hover:bg-gold-400 dark:bg-gold-500 dark:hover:bg-gold-400",
                )}
                onClick={() => setSelectedAlbum(album.ar)}
              >
                {pick(locale, album)}
              </Button>
            ))}
          </RevealGroup>
        </div>

        {/* Grid */}
        {filteredItems.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">{pick(locale, pageCopy.empty)}</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <RevealGroup stagger={50}>
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="group relative aspect-square overflow-hidden rounded-lg bg-muted text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <ImageOrPlaceholder
                    src={item.thumbnailUrl}
                    alt={pick(locale, item.title)}
                    fill
                    icon={item.type === "video" ? "Video" : "Image"}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  />

                  {item.type === "video" && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex size-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
                        <DynamicIcon name="Play" className="size-4 translate-x-[1px] fill-white" />
                      </span>
                    </span>
                  )}

                  <span className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-black/80 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="line-clamp-2 text-xs font-medium text-white">{pick(locale, item.title)}</span>
                    <span className="text-[11px] text-white/70">{formatShortDate(locale, item.date)}</span>
                  </span>
                </button>
              ))}
            </RevealGroup>
          </div>
        )}
      </section>

      <Dialog open={activeItem !== null} onOpenChange={(open) => !open && setActiveItem(null)}>
        <DialogContent className="sm:max-w-lg">
          {activeItem && (
            <>
              <div className="relative aspect-video w-full overflow-hidden rounded-md bg-muted">
                <ImageOrPlaceholder
                  src={activeItem.thumbnailUrl}
                  alt={pick(locale, activeItem.title)}
                  fill
                  icon={activeItem.type === "video" ? "Video" : "Image"}
                  className="object-cover"
                  sizes="(min-width: 640px) 512px, 100vw"
                />
                {activeItem.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
                      <DynamicIcon name="Play" className="size-5 translate-x-[1px] fill-white" />
                    </span>
                  </span>
                )}
              </div>
              <DialogHeader>
                <DialogTitle>{pick(locale, activeItem.title)}</DialogTitle>
                <DialogDescription>
                  {pick(locale, activeItem.album)} · {formatShortDate(locale, activeItem.date)}
                </DialogDescription>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
