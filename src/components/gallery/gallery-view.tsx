"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { ModalShell } from "@/components/ui/modal-shell";
import {
  galleryCategoryMeta,
  galleryCategoryOrder,
  galleryItemGradient,
  galleryItems,
  type GalleryCategoryId,
  type GalleryItem,
} from "@/lib/gallery-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

type Filter = "all" | GalleryCategoryId;

function aspectClass(item: GalleryItem) {
  if (item.aspect === "3/4") return "aspect-[3/4]";
  if (item.aspect === "1/1") return "aspect-square";
  return "aspect-[4/3]";
}

function tagVariant(cat: GalleryCategoryId): "royal" | "accent" | "muted" {
  if (cat === "awards" || cat === "events") return "accent";
  if (cat === "classroom" || cat === "workshops") return "royal";
  return "muted";
}

const tabTransition: Transition = { type: "spring", stiffness: 380, damping: 32 };

function GalleryMedia({
  item,
  sizes,
  priority,
}: {
  item: GalleryItem;
  /** Responsive width hints for `next/image` — tune with masonry/columns layout */
  sizes?: string;
  priority?: boolean;
}) {
  const base = cn("relative w-full overflow-hidden bg-navy-950", aspectClass(item));
  const defaultSizes = "(max-width: 768px) 100vw, (max-width: 1400px) 50vw, 380px";
  if (item.imageSrc) {
    return (
      <div className={base}>
        <Image
          src={item.imageSrc}
          alt={item.alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
          sizes={sizes ?? defaultSizes}
        />
      </div>
    );
  }
  return (
    <div
      className={cn(base, "bg-gradient-to-br", galleryItemGradient(item.tone))}
      role="img"
      aria-label={item.alt}
    />
  );
}

function GalleryTile({ item, onOpen }: { item: GalleryItem; onOpen: (item: GalleryItem) => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative mb-6 w-full break-inside-avoid overflow-hidden rounded-2xl text-left ring-1 ring-navy-950/10 transition hover:ring-royal-500/35 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/25"
      whileHover={reduce ? undefined : { y: -3 }}
      whileTap={reduce ? undefined : { scale: 0.992 }}
      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
    >
      <GalleryMedia item={item} sizes="(max-width: 768px) 100vw, (max-width: 1400px) 50vw, 380px" />
      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent p-4 transition-opacity duration-300",
          "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100",
        )}
      >
        <Tag variant={tagVariant(item.category)} className="mb-2 w-fit border-white/20 bg-black/25 text-[10px] text-white ring-white/25">
          {galleryCategoryMeta[item.category].label}
        </Tag>
        <p className="font-display text-base font-semibold tracking-tight text-white">{item.title}</p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">{item.caption}</p>
      </div>
    </motion.button>
  );
}

export function GalleryView() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const reduce = useReducedMotion();

  const filteredFeatured = useMemo(
    () => galleryItems.filter((i) => i.featured && (filter === "all" || i.category === filter)),
    [filter],
  );

  const filteredGrid = useMemo(
    () => galleryItems.filter((i) => !i.featured && (filter === "all" || i.category === filter)),
    [filter],
  );

  const open = useCallback((item: GalleryItem) => setActive(item), []);
  const close = useCallback(() => setActive(null), []);

  const descId = "gallery-lightbox-desc";

  return (
    <section id="gallery-explore" className={cn("scroll-mt-24 bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Explore"
          title="Moments from the academy"
          subtitle="Filter by category, tap any tile for a larger preview, and replace placeholders with your own photography when ready."
          titleUnderline
        />

        <div className="sticky top-16 z-30 -mx-4 border-b border-navy-950/10 bg-white/90 px-4 py-4 backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-0">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted sm:hidden">Category</p>
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            <motion.button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              onClick={() => setFilter("all")}
              layout
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={tabTransition}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                filter === "all"
                  ? "bg-navy-950 text-white shadow-md ring-1 ring-navy-950/20"
                  : "bg-navy-50 text-navy-950 ring-1 ring-navy-950/10 hover:ring-royal-500/40",
              )}
            >
              All
            </motion.button>
            {galleryCategoryOrder.map((id) => (
              <motion.button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                onClick={() => setFilter(id)}
                layout
                whileTap={reduce ? undefined : { scale: 0.97 }}
                transition={tabTransition}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  filter === id
                    ? "bg-navy-950 text-white shadow-md ring-1 ring-navy-950/20"
                    : "bg-navy-50 text-navy-950 ring-1 ring-navy-950/10 hover:ring-royal-500/40",
                )}
              >
                {galleryCategoryMeta[id].label}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-12 columns-1 gap-x-6 sm:columns-2 xl:columns-3">
          {filteredGrid.map((item) => (
            <GalleryTile key={item.id} item={item} onOpen={open} />
          ))}
        </div>

        {filteredGrid.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted">
            No additional grid items in this category yet—switch to <strong>All</strong> or try another filter.
          </p>
        ) : null}

        {filteredFeatured.length > 0 ? (
          <div className="mt-20 border-t border-navy-950/10 pt-16">
            <SectionHeading
              eyebrow="Featured"
              title="Featured moments"
              subtitle="Larger cards for milestones that deserve a second look—tap to preview."
              titleUnderline
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {filteredFeatured.map((item, featuredIdx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => open(item)}
                  className="group overflow-hidden rounded-[1.75rem] border border-navy-950/10 bg-white text-left ring-1 ring-navy-950/[0.05] transition hover:shadow-[var(--shadow-soft)] hover:ring-royal-500/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/25 motion-safe:hover:-translate-y-1"
                  whileHover={reduce ? undefined : { y: -4 }}
                  whileTap={reduce ? undefined : { scale: 0.99 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                    {item.imageSrc ? (
                      <Image
                        src={item.imageSrc}
                        alt={item.alt}
                        fill
                        priority={featuredIdx === 0}
                        loading={featuredIdx === 0 ? undefined : "lazy"}
                        className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
                        sizes="(max-width: 1024px) 100vw, 34vw"
                      />
                    ) : (
                      <div
                        className={cn("absolute inset-0 bg-gradient-to-br", galleryItemGradient(item.tone))}
                        role="img"
                        aria-label={item.alt}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <Tag variant={tagVariant(item.category)} className="border-white/20 bg-black/30 text-[10px] text-white ring-white/25">
                        {galleryCategoryMeta[item.category].label}
                      </Tag>
                      <p className="mt-3 font-display text-xl tracking-tight text-white">{item.title}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-muted">{item.caption}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ) : null}
      </Container>

      <ModalShell
        open={Boolean(active)}
        onClose={close}
        title={active?.title ?? "Preview"}
        descriptionId={descId}
        className="max-w-5xl"
      >
        {active ? (
          <div className="space-y-5">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-navy-950 ring-1 ring-navy-950/10">
              {active.imageSrc ? (
                <Image
                  src={active.imageSrc}
                  alt={active.alt}
                  fill
                  className="object-contain bg-navy-950"
                  sizes="(max-width: 896px) 100vw, 896px"
                />
              ) : (
                <div
                  className={cn("absolute inset-0 bg-gradient-to-br", galleryItemGradient(active.tone))}
                  role="img"
                  aria-label={active.alt}
                />
              )}
            </div>
            <p id={descId} className="text-sm leading-relaxed text-muted">
              {active.caption}
            </p>
            <p className="text-xs font-medium uppercase tracking-wide text-muted">{galleryCategoryMeta[active.category].short}</p>
          </div>
        ) : null}
      </ModalShell>
    </section>
  );
}
