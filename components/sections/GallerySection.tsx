'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import ArchitecturalPlate from '@/components/ArchitecturalPlate';
import {
  BlurFadeReveal,
  EDITORIAL_EASE,
  EditorialMaskReveal,
  HairlineRule,
  VIEWPORT_CONFIG,
} from '@/components/MotionPrimitives';
import { GALLERY_PLATES, type GalleryPlate } from '@/lib/media-gallery';

type GalleryCategory = 'All' | GalleryPlate['category'];

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Exteriors',
  'Interiors',
  'Outdoor & Wellness',
];

export default function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePlates =
    filter === 'All'
      ? GALLERY_PLATES
      : GALLERY_PLATES.filter((plate) => plate.category === filter);

  const activePlate =
    lightboxIndex !== null ? visiblePlates[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePlates.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePlates.length) % visiblePlates.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePlates.length]);

  return (
    <section
      id="gallery"
      className="bg-[#0A0B0D] text-white py-20 sm:py-28 scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10">
        {/* Header */}
        <div className="pb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <BlurFadeReveal>
              <p className="text-[14px] text-white/55 mb-3">
                Architectural Monograph &middot; {GALLERY_PLATES.length} Curated
                Studies
              </p>
            </BlurFadeReveal>
            <EditorialMaskReveal
              as="h2"
              text="Light, stone, and quiet proportion."
              className="text-[clamp(30px,4.5vw,52px)] leading-[1.08] tracking-tight text-white"
            />
          </div>

          <BlurFadeReveal delay={0.12}>
            <div
              role="group"
              aria-label="Filter architectural gallery"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      setLightboxIndex(null);
                    }}
                    className={`relative inline-flex items-center justify-center rounded-full text-[14px] px-4 py-1.5 whitespace-nowrap border transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'text-black border-white'
                        : 'bg-transparent text-white border-white/25 hover:border-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">
                      {cat === 'All' ? 'All Spaces' : cat}
                    </span>
                  </button>
                );
              })}
            </div>
          </BlurFadeReveal>
        </div>

        <HairlineRule tone="light" />

        {/* Asymmetric Editorial Photo Mosaic */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {visiblePlates.map((plate, index) => (
            <motion.button
              key={plate.id}
              layout="position"
              type="button"
              onClick={() => setLightboxIndex(index)}
              initial={{ opacity: 0, y: 26, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.72,
                delay: (index % 3) * 0.07,
                ease: EDITORIAL_EASE,
              }}
              className={`group relative flex flex-col h-full text-left overflow-hidden border border-white/10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                filter === 'All' ? plate.spanClass : 'md:col-span-6'
              }`}
            >
              <ArchitecturalPlate
                mediaKey={plate.mediaKey}
                alt={`${plate.title} — ${plate.location}`}
                hoverZoom
                sizes="(max-width: 768px) 100vw, 60vw"
                className={
                  filter === 'All'
                    ? `${plate.aspectClass} min-h-[260px]`
                    : 'aspect-[16/10]'
                }
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-between gap-4">
                <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <p className="text-[12px] text-white/70">
                    {plate.location} &middot; {plate.category}
                  </p>
                  <p
                    className="mt-1 text-[17px] sm:text-[19px] text-white leading-snug"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {plate.title}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-white/65 tabular-nums shrink-0">
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-500 ease-out group-hover:rotate-180"
                  >
                    &#x2733;&#xFE0E;
                  </span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Animated Lightbox Viewer */}
      <AnimatePresence>
        {activePlate && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activePlate.title} full-screen photograph`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/94 backdrop-blur-sm text-white flex flex-col justify-between p-5 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="flex items-center justify-between gap-4"
              onClick={(event) => event.stopPropagation()}
            >
              <span className="text-[14px] text-white/65 tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePlates.length).padStart(2, '0')} &middot;{' '}
                {activePlate.category}
              </span>
              <motion.button
                type="button"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 text-[22px] leading-none hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
              >
                &times;
              </motion.button>
            </div>

            <div
              className="relative w-full max-w-5xl mx-auto my-6 flex-1 min-h-[260px]"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlate.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="h-full w-full"
                >
                  <ArchitecturalPlate
                    mediaKey={activePlate.mediaKey}
                    alt={activePlate.title}
                    sizes="100vw"
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              className="max-w-5xl w-full mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              onClick={(event) => event.stopPropagation()}
            >
              <div>
                <h3
                  className="text-[20px] sm:text-[24px] text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {activePlate.title}
                </h3>
                <p className="text-[14px] text-white/65">
                  {activePlate.location} &middot; {activePlate.architect}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePlates.length) %
                        visiblePlates.length
                    )
                  }
                  className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-2 text-[14px] hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
                >
                  &larr; Previous
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visiblePlates.length)
                  }
                  className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-2 text-[14px] hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
                >
                  Next &rarr;
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
