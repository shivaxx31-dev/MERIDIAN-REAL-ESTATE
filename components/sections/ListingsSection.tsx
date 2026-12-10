'use client';

import { useEffect, useMemo, useState } from 'react';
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
import {
  RESIDENCE_LISTINGS,
  type PropertyCategory,
  type ResidenceListing,
} from '@/lib/real-estate-data';

type FilterOption = 'All' | 'Saved' | PropertyCategory;
type SortOption = 'featured' | 'price-desc' | 'price-asc';

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Penthouse',
  'Coastal Villa',
  'Townhouse',
];

interface ListingsSectionProps {
  standalone?: boolean;
  onBookProperty?: (propertyName: string) => void;
}

export default function ListingsSection({
  standalone = false,
  onBookProperty,
}: ListingsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedListing, setSelectedListing] =
    useState<ResidenceListing | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    if (!selectedListing) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedListing(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedListing]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openDossier = (listing: ResidenceListing) => {
    setSelectedListing(listing);
    setActivePhotoIndex(0);
  };

  const visibleListings = useMemo(() => {
    let filtered = RESIDENCE_LISTINGS;
    if (selectedCategory === 'Saved') {
      filtered = RESIDENCE_LISTINGS.filter((item) =>
        savedIds.includes(item.id)
      );
    } else if (selectedCategory !== 'All') {
      filtered = RESIDENCE_LISTINGS.filter(
        (item) => item.category === selectedCategory
      );
    }

    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.priceValue - a.priceValue);
    }
    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.priceValue - b.priceValue);
    }
    return filtered;
  }, [selectedCategory, sortBy, savedIds]);

  const handleBookClick = (propertyName: string) => {
    if (onBookProperty) {
      setSelectedListing(null);
      onBookProperty(propertyName);
    }
  };

  const savedNames = RESIDENCE_LISTINGS.filter((item) =>
    savedIds.includes(item.id)
  )
    .map((item) => item.name)
    .join(', ');

  return (
    <section
      id="listings"
      className={`bg-white text-black scroll-mt-20 ${
        standalone ? 'min-h-screen pt-28 sm:pt-36 pb-24' : 'py-20 sm:py-28'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10">
        {/* Header */}
        <div className="pb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <BlurFadeReveal>
              <p className="text-[14px] text-black/55 mb-3">
                Curated Portfolio &middot; {RESIDENCE_LISTINGS.length} Active
                Mandates
              </p>
            </BlurFadeReveal>
            <EditorialMaskReveal
              as={standalone ? 'h1' : 'h2'}
              text="Exclusive architectural residences."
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
              Every residence represented by Meridian is chosen for proportion,
              material integrity, and enduring scarcity.
            </p>
            {!standalone && (
              <Link
                href="/listings"
                className="text-[14px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
              >
                Open full listings page
              </Link>
            )}
          </BlurFadeReveal>
        </div>

        <HairlineRule />

        {/* Filter, Shortlist & Sort Controls */}
        <BlurFadeReveal
          delay={0.08}
          className="py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div
            role="group"
            aria-label="Filter listings by property type"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedCategory(option)}
                  className={`relative inline-flex items-center justify-center rounded-full text-[14px] px-4 py-1.5 whitespace-nowrap border transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'text-white border-black'
                      : 'bg-white text-black border-black/15 hover:border-black'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="listings-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-black"
                    />
                  )}
                  <span className="relative z-10">
                    {option === 'All' ? 'All Residences' : `${option}s`}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === 'Saved' ? 'All' : 'Saved'
                )
              }
              className={`relative inline-flex items-center justify-center rounded-full text-[14px] px-4 py-1.5 whitespace-nowrap tabular-nums border transition-colors duration-200 cursor-pointer ${
                selectedCategory === 'Saved'
                  ? 'text-white border-black'
                  : 'bg-[#F7F6F3] text-black border-black/15 hover:border-black'
              }`}
            >
              {selectedCategory === 'Saved' && (
                <motion.span
                  layoutId="listings-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-black"
                />
              )}
              <span className="relative z-10">
                Shortlist ({savedIds.length})
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[14px]">
            {savedIds.length > 0 &&
              (onBookProperty ? (
                <button
                  type="button"
                  onClick={() =>
                    onBookProperty(`Shortlisted Residences: ${savedNames}`)
                  }
                  className="text-black underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap cursor-pointer"
                >
                  Tour {savedIds.length} saved
                </button>
              ) : (
                <Link
                  href={`/contact?intent=viewing&property=${encodeURIComponent(
                    `Shortlisted Residences: ${savedNames}`
                  )}`}
                  className="text-black underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap"
                >
                  Tour {savedIds.length} saved
                </Link>
              ))}

            <div className="flex items-center gap-3">
              <label
                htmlFor="listings-sort"
                className="text-black/55 whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="listings-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as SortOption)}
                className="border border-black/15 rounded-full bg-white px-4 py-1.5 text-[14px] text-black focus:outline-none focus:border-black transition-colors cursor-pointer"
              >
                <option value="featured">Featured order</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
              </select>
            </div>
          </div>
        </BlurFadeReveal>

        <HairlineRule delay={0.1} />

        {/* Empty Shortlist State */}
        {visibleListings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="py-20 text-center space-y-4"
          >
            <p className="text-[18px] text-black">
              No residences saved in your shortlist yet.
            </p>
            <p className="text-[15px] text-black/60">
              Save any property while browsing to compare and request a combined
              private viewing.
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedCategory('All')}
              className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/80 transition-colors cursor-pointer"
            >
              View all residences
            </motion.button>
          </motion.div>
        ) : (
          /* Editorial Photographed Grid */
          <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {visibleListings.map((listing, index) => {
              const isLead = index === 0 && selectedCategory === 'All';
              const isSaved = savedIds.includes(listing.id);
              return (
                <motion.article
                  key={listing.id}
                  layout="position"
                  initial={{ opacity: 0, y: 28, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.72,
                    delay: (index % 2) * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`group flex flex-col ${
                    isLead ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => openDossier(listing)}
                    className="relative block w-full text-left overflow-hidden border border-black/10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  >
                    <ArchitecturalPlate
                      mediaKey={listing.mediaKey}
                      alt={`${listing.name} — ${listing.neighborhood}, ${listing.city}`}
                      hoverZoom
                      sizes={
                        isLead
                          ? '(max-width: 768px) 100vw, 90vw'
                          : '(max-width: 768px) 100vw, 48vw'
                      }
                      className={
                        isLead
                          ? 'aspect-[16/9] md:aspect-[21/9]'
                          : 'aspect-[16/10]'
                      }
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 right-4 bg-white/95 text-black rounded-full px-4 py-1.5 text-[13px] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out"
                    >
                      Inspect dossier &rarr;
                    </span>
                  </button>

                  <div className="pt-5 flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <h3
                        className="text-[22px] sm:text-[26px] tracking-tight text-black group-hover:opacity-75 transition-opacity duration-200"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {listing.name}
                      </h3>
                      <span className="text-[20px] sm:text-[22px] text-black tabular-nums whitespace-nowrap">
                        {listing.price}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-black/60">
                      <span>
                        {listing.neighborhood}, {listing.city}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="tabular-nums">
                        {listing.beds} Bed / {listing.baths} Bath
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="tabular-nums">{listing.sqft}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{listing.status}</span>
                    </div>

                    <p className="mt-1.5 text-[15px] leading-relaxed text-black/75 max-w-2xl">
                      {listing.headline}
                    </p>

                    <div className="pt-3 flex flex-wrap items-center gap-3 sm:gap-4">
                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => openDossier(listing)}
                        className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap cursor-pointer"
                      >
                        Inspect dossier
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleSaved(listing.id)}
                        aria-pressed={isSaved}
                        className={`inline-flex items-center justify-center rounded-full text-[14px] px-4 py-2 whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                          isSaved
                            ? 'bg-black text-white border border-black'
                            : 'bg-white text-black border border-black/15 hover:bg-black hover:text-white'
                        }`}
                      >
                        {isSaved ? 'Saved' : 'Save'}
                      </motion.button>

                      {onBookProperty ? (
                        <button
                          type="button"
                          onClick={() => handleBookClick(listing.name)}
                          className="text-[14px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap cursor-pointer"
                        >
                          Book private viewing
                        </button>
                      ) : (
                        <Link
                          href={`/contact?intent=viewing&property=${encodeURIComponent(
                            listing.name
                          )}`}
                          className="text-[14px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap"
                        >
                          Book private viewing
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Multi-Photo Interactive Residence Dossier Drawer */}
      <AnimatePresence>
        {selectedListing && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex justify-end bg-black/50 backdrop-blur-[2px]"
            onClick={() => setSelectedListing(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="relative h-full w-full max-w-xl bg-white text-black px-6 sm:px-9 py-7 overflow-y-auto flex flex-col justify-between border-l border-black/10"
              onClick={(event) => event.stopPropagation()}
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/10">
                  <div>
                    <p className="text-[13px] text-black/55">
                      {selectedListing.neighborhood}, {selectedListing.city}{' '}
                      &middot; {selectedListing.status}
                    </p>
                    <h2
                      id="dossier-modal-title"
                      className="mt-1 text-[24px] sm:text-[28px] tracking-tight text-black"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {selectedListing.name}
                    </h2>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedListing(null)}
                    aria-label="Close residence dossier"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/15 text-[20px] leading-none hover:bg-black hover:text-white transition-colors duration-200 shrink-0 cursor-pointer"
                  >
                    &times;
                  </motion.button>
                </div>

                {/* Active Main Photograph with Crossfade */}
                <div className="mt-6 border border-black/10 overflow-hidden bg-[#ECEAE4]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedListing.id}-${activePhotoIndex}`}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                    >
                      <ArchitecturalPlate
                        mediaKey={
                          selectedListing.galleryKeys[activePhotoIndex] ??
                          selectedListing.mediaKey
                        }
                        alt={selectedListing.name}
                        sizes="(max-width: 768px) 100vw, 520px"
                        className="aspect-[16/10]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Thumbnail Gallery Strip */}
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {selectedListing.galleryKeys.map((key, idx) => {
                    const active = idx === activePhotoIndex;
                    return (
                      <button
                        key={`${key}-${idx}`}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        aria-label={`View photo ${idx + 1} of ${selectedListing.name}`}
                        className={`overflow-hidden border transition-all duration-200 cursor-pointer ${
                          active
                            ? 'border-black opacity-100'
                            : 'border-black/15 opacity-55 hover:opacity-100'
                        }`}
                      >
                        <ArchitecturalPlate
                          mediaKey={key}
                          sizes="180px"
                          className="aspect-[16/10]"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-black/10">
                  <div>
                    <p className="text-[12px] text-black/50">Offering Price</p>
                    <p className="mt-1 text-[16px] text-black tabular-nums">
                      {selectedListing.price}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-black/50">Interior Area</p>
                    <p className="mt-1 text-[16px] text-black tabular-nums">
                      {selectedListing.sqft}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-black/50">Layout</p>
                    <p className="mt-1 text-[16px] text-black tabular-nums">
                      {selectedListing.beds} Bed / {selectedListing.baths} Bath
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-black/50">Completed</p>
                    <p className="mt-1 text-[16px] text-black tabular-nums">
                      {selectedListing.yearBuilt}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <p className="text-[13px] text-black/50 mb-1.5">
                      Architect: {selectedListing.architect}
                    </p>
                    <p className="text-[15px] leading-relaxed text-black/80">
                      {selectedListing.summary}
                    </p>
                  </div>

                  <div>
                    <h3
                      className="text-[16px] text-black mb-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Material Palette
                    </h3>
                    <ul className="space-y-1.5 text-[14px] text-black/75">
                      {selectedListing.materials.map((mat) => (
                        <li key={mat}>&mdash; {mat}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3
                      className="text-[16px] text-black mb-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Architectural Highlights
                    </h3>
                    <ul className="space-y-1.5 text-[14px] text-black/75">
                      {selectedListing.highlights.map((hl) => (
                        <li key={hl}>&mdash; {hl}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                {onBookProperty ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleBookClick(selectedListing.name)}
                    className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-6 py-2.5 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap cursor-pointer"
                  >
                    Schedule private viewing
                  </motion.button>
                ) : (
                  <Link
                    href={`/contact?intent=viewing&property=${encodeURIComponent(
                      selectedListing.name
                    )}`}
                    className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-6 py-2.5 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap"
                  >
                    Schedule private viewing
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedListing(null)}
                  className="text-[14px] text-black/65 hover:text-black transition-colors cursor-pointer"
                >
                  Close dossier
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
