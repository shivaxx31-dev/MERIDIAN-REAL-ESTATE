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
} from '@/components/MotionPrimitives';
import {
  JOURNAL_ARTICLES,
  type JournalArticle,
} from '@/lib/real-estate-data';

type TopicFilter = 'All' | JournalArticle['category'];

const TOPIC_FILTERS: TopicFilter[] = [
  'All',
  'Market Research',
  'Architecture',
  'Advisory',
];

interface JournalSectionProps {
  standalone?: boolean;
  onRequestBriefing?: (title: string) => void;
}

export default function JournalSection({
  standalone = false,
  onRequestBriefing,
}: JournalSectionProps) {
  const [filter, setFilter] = useState<TopicFilter>('All');
  const [activeArticleId, setActiveArticleId] = useState<string>(
    JOURNAL_ARTICLES[0].id
  );

  const visibleArticles =
    filter === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((article) => article.category === filter);

  const activeArticle =
    visibleArticles.find((article) => article.id === activeArticleId) ??
    visibleArticles[0];

  return (
    <section
      id="journal"
      className={`bg-white text-black scroll-mt-20 ${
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
                Meridian Journal &middot; Editorial Research
              </p>
            </BlurFadeReveal>
            <EditorialMaskReveal
              as={standalone ? 'h1' : 'h2'}
              text="Notes on permanence, architecture, and quiet markets."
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
              Quarterly field notes published by Meridian’s research and
              architectural advisory partners.
            </p>
            {!standalone && (
              <Link
                href="/journal"
                className="text-[14px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
              >
                Open full journal page
              </Link>
            )}
          </BlurFadeReveal>
        </div>

        <HairlineRule />

        {/* Category Tabs */}
        <BlurFadeReveal delay={0.08} className="py-6 flex flex-wrap gap-2">
          {TOPIC_FILTERS.map((topic) => {
            const isActive = filter === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setFilter(topic)}
                className={`relative inline-flex items-center justify-center rounded-full text-[14px] px-4 py-1.5 whitespace-nowrap border transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white border-black'
                    : 'bg-white text-black border-black/15 hover:border-black'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="journal-topic-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-black"
                  />
                )}
                <span className="relative z-10">
                  {topic === 'All' ? 'All Dispatches' : topic}
                </span>
              </button>
            );
          })}
        </BlurFadeReveal>

        <HairlineRule delay={0.1} />

        {/* Editorial Index with Thumbnails + Illustrated Essay Reader */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <BlurFadeReveal className="lg:col-span-5 divide-y divide-black/10 border-t border-b border-black/10 self-start">
            {visibleArticles.map((article) => {
              const selected = activeArticle?.id === article.id;
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setActiveArticleId(article.id)}
                  className={`group w-full text-left py-5 px-4 -mx-4 flex items-start gap-4 transition-colors duration-200 cursor-pointer ${
                    selected ? 'bg-[#F7F6F3]' : 'hover:bg-black/[0.025]'
                  }`}
                >
                  <div className="w-24 shrink-0 border border-black/10 overflow-hidden mt-0.5">
                    <ArchitecturalPlate
                      mediaKey={article.mediaKey}
                      alt={article.title}
                      hoverZoom
                      sizes="96px"
                      className="aspect-[4/3]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] text-black/50">
                      {article.category} &middot; {article.date}
                    </p>
                    <h3
                      className="mt-1 text-[18px] leading-snug tracking-tight text-black transition-transform duration-200 group-hover:translate-x-0.5"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-black/65 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                </button>
              );
            })}
          </BlurFadeReveal>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeArticle && (
                <motion.article
                  key={activeArticle.id}
                  initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                  transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                  className="border border-black/10 bg-[#FAFAFA] overflow-hidden"
                >
                  <ArchitecturalPlate
                    mediaKey={activeArticle.mediaKey}
                    alt={activeArticle.title}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="aspect-[16/9]"
                  />
                  <div className="p-7 sm:p-10">
                    <p className="text-[13px] text-black/50">
                      {activeArticle.category} &middot; {activeArticle.date}{' '}
                      &middot; {activeArticle.readTime}
                    </p>
                    <h3
                      className="mt-3 text-[28px] sm:text-[34px] leading-[1.14] tracking-tight text-black"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {activeArticle.title}
                    </h3>
                    <p className="mt-4 text-[17px] leading-relaxed text-black/80">
                      {activeArticle.excerpt}
                    </p>

                    <div className="mt-7 pt-7 border-t border-black/10 space-y-5 text-[16px] leading-[1.7] text-black/80">
                      {activeArticle.body.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-[14px] text-black/55">
                        Need the full quarterly briefing?
                      </span>
                      {onRequestBriefing ? (
                        <motion.button
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() =>
                            onRequestBriefing(
                              `Research Request: ${activeArticle.title}`
                            )
                          }
                          className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap cursor-pointer"
                        >
                          Request research briefing
                        </motion.button>
                      ) : (
                        <Link
                          href={`/contact?intent=viewing&property=${encodeURIComponent(
                            `Research Request: ${activeArticle.title}`
                          )}`}
                          className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap"
                        >
                          Request research briefing
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
