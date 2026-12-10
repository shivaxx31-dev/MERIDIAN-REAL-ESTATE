'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import ArchitecturalPlate from '@/components/ArchitecturalPlate';
import {
  BlurFadeReveal,
  EDITORIAL_EASE,
  EditorialMaskReveal,
  HairlineRule,
  VIEWPORT_CONFIG,
} from '@/components/MotionPrimitives';
import { NEIGHBORHOOD_GUIDES } from '@/lib/real-estate-data';

interface NeighborhoodsSectionProps {
  standalone?: boolean;
  onRequestDossier?: (label: string) => void;
}

export default function NeighborhoodsSection({
  standalone = false,
  onRequestDossier,
}: NeighborhoodsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(NEIGHBORHOOD_GUIDES[0].id);

  const activeGuide =
    NEIGHBORHOOD_GUIDES.find((guide) => guide.id === selectedId) ??
    NEIGHBORHOOD_GUIDES[0];

  return (
    <section
      id="neighborhoods"
      className={`bg-[#F7F6F3] text-black scroll-mt-20 ${
        standalone
          ? 'min-h-screen pt-28 sm:pt-36 pb-24'
          : 'py-20 sm:py-28 border-t border-black/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10">
        {/* Header */}
        <div className="pb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <BlurFadeReveal>
              <p className="text-[14px] text-black/55 mb-3">
                Global Enclaves &middot; 04 Core Markets
              </p>
            </BlurFadeReveal>
            <EditorialMaskReveal
              as={standalone ? 'h1' : 'h2'}
              text="Neighborhoods with lasting architectural provenance."
              className={
                standalone
                  ? 'text-[clamp(34px,5vw,58px)] leading-[1.08] tracking-tight text-black'
                  : 'text-[clamp(30px,4.5vw,52px)] leading-[1.08] tracking-tight text-black'
              }
            />
          </div>

          <BlurFadeReveal
            delay={0.14}
            className="max-w-md flex flex-col items-start lg:items-end gap-3"
          >
            <p className="text-[16px] leading-relaxed text-black/65 lg:text-right">
              We focus our advisory desks exclusively in four supply-constrained
              markets where design literacy shapes long-term value.
            </p>
            {!standalone && (
              <Link
                href="/neighborhoods"
                className="text-[14px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
              >
                Open full neighborhoods page
              </Link>
            )}
          </BlurFadeReveal>
        </div>

        <HairlineRule />

        {/* Market Selector */}
        <BlurFadeReveal delay={0.08} className="py-6 flex flex-wrap gap-2">
          {NEIGHBORHOOD_GUIDES.map((guide) => {
            const active = guide.id === activeGuide.id;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setSelectedId(guide.id)}
                className={`relative inline-flex items-center justify-center rounded-full text-[14px] px-5 py-2 whitespace-nowrap border transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'text-white border-black'
                    : 'bg-white text-black border-black/15 hover:border-black'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="enclave-selector-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-black"
                  />
                )}
                <span className="relative z-10">{guide.name}</span>
              </button>
            );
          })}
        </BlurFadeReveal>

        <HairlineRule delay={0.1} />

        {/* Visual Spotlight Active Enclave with Smooth Editorial Crossfade */}
        <div className="py-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGuide.id}
              initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
            >
              {/* Enclave Hero Photograph */}
              <div className="lg:col-span-6 border border-black/10 overflow-hidden bg-white">
                <ArchitecturalPlate
                  mediaKey={activeGuide.mediaKey}
                  alt={`${activeGuide.name}, ${activeGuide.city}`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]"
                />
              </div>

              {/* Enclave Editorial Brief & Metrics */}
              <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-black/10 p-6 sm:p-9 space-y-7">
                <div className="space-y-4">
                  <p className="text-[13px] text-black/55">
                    {activeGuide.city} &middot; {activeGuide.country}
                  </p>
                  <h3
                    className="text-[28px] sm:text-[36px] leading-[1.12] tracking-tight text-black"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {activeGuide.name}
                  </h3>
                  <p className="text-[17px] leading-relaxed text-black/80">
                    {activeGuide.character}
                  </p>
                  <p className="text-[15px] leading-relaxed text-black/70">
                    {activeGuide.overview}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 py-5 border-t border-b border-black/10">
                  <div>
                    <p className="text-[12px] text-black/50">Active</p>
                    <p className="mt-1 text-[22px] text-black tabular-nums">
                      {String(activeGuide.activeCount).padStart(2, '0')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-black/50">Median Ask</p>
                    <p className="mt-1 text-[22px] text-black tabular-nums">
                      {activeGuide.medianPrice}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-black/50">Avg. Scale</p>
                    <p className="mt-1 text-[16px] text-black tabular-nums pt-1">
                      {activeGuide.avgSqft}
                    </p>
                  </div>
                </div>

                <div>
                  <h4
                    className="text-[15px] text-black mb-2.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Architectural Signatures
                  </h4>
                  <ul className="space-y-2 text-[14px] leading-relaxed text-black/75">
                    {activeGuide.architecturalNotes.map((note) => (
                      <li key={note}>&mdash; {note}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  {onRequestDossier ? (
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() =>
                        onRequestDossier(`${activeGuide.name} Private Dossier`)
                      }
                      className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-6 py-2.5 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap cursor-pointer"
                    >
                      Request {activeGuide.name} dossier
                    </motion.button>
                  ) : (
                    <Link
                      href={`/contact?intent=viewing&property=${encodeURIComponent(
                        `${activeGuide.name} Private Dossier`
                      )}`}
                      className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-6 py-2.5 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap"
                    >
                      Request {activeGuide.name} dossier
                    </Link>
                  )}
                  <Link
                    href={standalone ? '/listings' : '#listings'}
                    className="text-[14px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap"
                  >
                    View active listings
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <HairlineRule />

        {/* Visual 4-Market Enclave Grid */}
        <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEIGHBORHOOD_GUIDES.map((guide, idx) => {
            const active = guide.id === activeGuide.id;
            return (
              <motion.button
                key={guide.id}
                type="button"
                onClick={() => setSelectedId(guide.id)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className={`group text-left bg-white border transition-colors duration-200 cursor-pointer overflow-hidden flex flex-col ${
                  active
                    ? 'border-black'
                    : 'border-black/10 hover:border-black/40'
                }`}
              >
                <ArchitecturalPlate
                  mediaKey={guide.mediaKey}
                  alt={guide.name}
                  hoverZoom
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="aspect-[4/3]"
                />
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[12px] text-black/50 tabular-nums">
                      {String(idx + 1).padStart(2, '0')} &middot; {guide.city}
                    </p>
                    <h4
                      className="mt-1 text-[18px] text-black"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {guide.name}
                    </h4>
                  </div>
                  <p className="text-[13px] text-black/65 tabular-nums">
                    {guide.medianPrice} median &middot; {guide.activeCount} homes
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
