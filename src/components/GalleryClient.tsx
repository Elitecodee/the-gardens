"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_ITEMS, type GalleryCategory } from "@/data/gallery";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All Moments" },
  { id: "spaces", label: "The Spaces" },
  { id: "culinary", label: "Culinary" },
  { id: "cocktails", label: "Cocktails & Lounge" },
];

export default function GalleryClient() {
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const items =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current!.children,
        { opacity: 0, y: 20, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, items.length]);

  const activeItem =
    lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  return (
    <section className="bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Filter Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-200 ${
                    selected
                      ? "bg-canopy text-ivory"
                      : "border border-ink/15 bg-sand/50 text-ink hover:border-canopy/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">
            {items.length} Photographs
          </p>
        </div>

        {/* Masonry-inspired Responsive Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border border-ink/10 bg-sand text-left focus-visible:outline-brass ${
                item.span === "wide" ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
              }`}
              aria-label={`View ${item.title} in full size`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={
                  item.span === "wide"
                    ? "(max-width: 640px) 100vw, 66vw"
                    : "(max-width: 640px) 100vw, 33vw"
                }
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canopy/80 via-canopy/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-ivory opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brass-light">
                    {item.category}
                  </p>
                  <p className="font-display text-2xl font-light mt-0.5">
                    {item.title}
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory/15 backdrop-blur-sm">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-canopy/95 p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex w-full items-center justify-between text-ivory">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-brass-light">
                  {lightboxIndex + 1} / {items.length} · {activeItem.category}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-light">
                  {activeItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-brass-light hover:text-brass-light"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-ivory/15 bg-black/30">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="95vw"
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + items.length) % items.length
                  )
                }
                aria-label="Previous image"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory hover:border-brass-light hover:text-brass-light"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % items.length)
                }
                aria-label="Next image"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory hover:border-brass-light hover:text-brass-light"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
