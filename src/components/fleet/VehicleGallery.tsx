"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, Info, X } from "lucide-react";
import type { VehicleGalleryItem } from "@/config/fleet";

interface VehicleGalleryProps {
  vehicleName: string;
  primaryImage: string;
  primaryAlt: string;
  gallery?: VehicleGalleryItem[];
  imageNote?: string;
  isLuxury?: boolean;
}

export function VehicleGallery({
  vehicleName,
  primaryImage,
  primaryAlt,
  gallery,
  imageNote,
  isLuxury = false,
}: VehicleGalleryProps) {
  const items: VehicleGalleryItem[] =
    gallery && gallery.length > 0
      ? gallery
      : [
          {
            src: primaryImage,
            alt: primaryAlt,
            label: "Front Three-Quarter",
            isRepresentative: true,
          },
        ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const hasMultiple = items.length > 1;
  const current = items[activeIndex] ?? items[0];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft" && hasMultiple) goPrev();
      else if (e.key === "ArrowRight" && hasMultiple) goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, hasMultiple, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) >= 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="space-y-3">
      {/* Main 16:9 Interactive Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`group relative aspect-video w-full overflow-hidden rounded-3xl border shadow-2xl select-none ${
          isLuxury
            ? "border-[#D8B673]/30 bg-[#050507]"
            : "border-white/15 bg-navy-elevated"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.src}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative h-full w-full"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              preload={activeIndex === 0}
              loading={activeIndex === 0 ? "eager" : "lazy"}
              fetchPriority={activeIndex === 0 ? "high" : "auto"}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Top Bar: Angle Label + Fullscreen Trigger */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3.5 sm:p-4 bg-gradient-to-b from-black/55 via-black/15 to-transparent">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/80 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-pure-white">
            <span>{current.label}</span>
            {hasMultiple && (
              <span className="text-gold">
                · {activeIndex + 1}/{items.length}
              </span>
            )}
          </span>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open full-screen preview of ${vehicleName} (${current.label})`}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-navy/80 backdrop-blur-md border border-white/20 px-3 py-1.5 text-xs font-semibold text-pure-white hover:bg-gold hover:text-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Full Screen</span>
          </button>
        </div>

        {/* Prev / Next Controls when multiple images exist */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous vehicle photograph"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy/75 text-pure-white backdrop-blur-md border border-white/20 hover:bg-gold hover:text-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next vehicle photograph"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy/75 text-pure-white backdrop-blur-md border border-white/20 hover:bg-gold hover:text-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Representative badge */}
        {current.isRepresentative && (
          <div className="pointer-events-none absolute bottom-3 left-3.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 px-2.5 py-0.5 text-[10px] font-medium text-pure-white/85">
              <Info className="h-3 w-3 text-gold" aria-hidden="true" />
              <span>Representative Image</span>
            </span>
          </div>
        )}
      </div>

      {/* Thumbnail Strip */}
      {hasMultiple && (
        <div
          role="tablist"
          aria-label={`${vehicleName} gallery views`}
          className="grid grid-cols-4 sm:grid-cols-5 gap-2.5"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${item.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`group relative aspect-video overflow-hidden rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isActive
                    ? "border-gold ring-2 ring-gold/60 opacity-100"
                    : "border-white/15 opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  unoptimized
                  loading="lazy"
                  sizes="160px"
                  className="object-cover object-center"
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/65 px-1.5 py-0.5 text-[10px] font-medium text-pure-white truncate text-center">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Representative / Note Caption */}
      {imageNote && (
        <p className="text-xs text-pure-white/65 italic">{imageNote}</p>
      )}

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${vehicleName} full-screen photograph`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen preview"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-pure-white hover:bg-gold hover:text-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full max-w-6xl space-y-3"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />

                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-pure-white border border-white/20 hover:bg-gold hover:text-navy transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-pure-white border border-white/20 hover:bg-gold hover:text-navy transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-pure-white/80 px-1">
                <span>
                  <strong className="text-gold">{vehicleName}</strong> —{" "}
                  {current.label}
                  {current.isRepresentative ? " (Representative Image)" : ""}
                </span>
                {hasMultiple && (
                  <span>
                    {activeIndex + 1} of {items.length}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
