'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import ArchitecturalPlate from '@/components/ArchitecturalPlate';
import {
  AnimatedMetricValue,
  BlurFadeReveal,
  EDITORIAL_EASE,
  EditorialMaskReveal,
  HairlineRule,
  ParallaxFrame,
  VIEWPORT_CONFIG,
} from '@/components/MotionPrimitives';
import {
  ADVISORY_METRICS,
  ADVISORY_PRINCIPLES,
  CLIENT_NOTES,
  RECENT_CLOSINGS,
} from '@/lib/real-estate-data';

interface AdvisorySectionProps {
  standalone?: boolean;
  onSelectIntent?: (intent: 'viewing' | 'sell') => void;
}

export default function AdvisorySection({
  standalone = false,
  onSelectIntent,
}: AdvisorySectionProps) {
  return (
    <section
      id="advisory"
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
                Meridian Private Advisory
              </p>
            </BlurFadeReveal>
            <EditorialMaskReveal
              as={standalone ? 'h1' : 'h2'}
              text="Discreet representation for singular properties."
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
              We operate like a private architectural office—pairing deep design
              fluency with quiet institutional execution.
            </p>
            {!standalone && (
              <Link
                href="/advisory"
                className="text-[14px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
              >
                Open full advisory page
              </Link>
            )}
          </BlurFadeReveal>
        </div>

        <HairlineRule />

        {/* 4-Column Track Record Strip with Animated Metrics */}
        <div className="py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {ADVISORY_METRICS.map((metric, idx) => (
            <BlurFadeReveal key={metric.label} delay={idx * 0.07}>
              <AnimatedMetricValue
                value={metric.value}
                className="text-[36px] sm:text-[46px] leading-none tracking-tight text-black tabular-nums"
              />
              <p className="mt-2.5 text-[15px] text-black">{metric.label}</p>
              <p className="text-[13px] text-black/55">{metric.context}</p>
            </BlurFadeReveal>
          ))}
        </div>

        <HairlineRule />

        {/* 2-Photo Architectural Materiality Diptych with Subtle Opposing Parallax */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          <figure className="md:col-span-7 flex flex-col gap-3">
            <ParallaxFrame
              offset={20}
              className="border border-black/10 aspect-[16/10]"
            >
              <ArchitecturalPlate
                mediaKey="kitchen"
                alt="Monolithic Pietra Grey limestone kitchen island and walnut cabinetry"
                sizes="(max-width: 768px) 100vw, 58vw"
                className="h-full w-full"
              />
            </ParallaxFrame>
            <BlurFadeReveal delay={0.1}>
              <figcaption className="text-[13px] text-black/55">
                Material provenance inspection &middot; Honed Pietra Grey stone,
                unlacquered brass &amp; quarter-sawn walnut
              </figcaption>
            </BlurFadeReveal>
          </figure>

          <figure className="md:col-span-5 flex flex-col gap-3">
            <ParallaxFrame
              offset={-18}
              className="border border-black/10 aspect-[4/3] md:aspect-[16/14]"
            >
              <ArchitecturalPlate
                mediaKey="kensington"
                alt="Cantilevered Portland limestone staircase opening to birch garden"
                sizes="(max-width: 768px) 100vw, 40vw"
                className="h-full w-full"
              />
            </ParallaxFrame>
            <BlurFadeReveal delay={0.16}>
              <figcaption className="text-[13px] text-black/55">
                Structural &amp; daylight geometry evaluation &middot; Kensington
                conservation townhouse
              </figcaption>
            </BlurFadeReveal>
          </figure>
        </div>

        <HairlineRule />

        {/* Operating Principles */}
        <div className="py-12">
          <div className="divide-y divide-black/10">
            {ADVISORY_PRINCIPLES.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="group py-7 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 text-[14px] text-black/45 tabular-nums">
                  {item.index}.
                </span>
                <h3
                  className="md:col-span-4 text-[22px] tracking-tight text-black transition-transform duration-300 ease-out group-hover:translate-x-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.title}
                </h3>
                <p className="md:col-span-6 text-[16px] leading-relaxed text-black/75">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <HairlineRule />

        {/* Recent Private Closings Ledger */}
        <div className="py-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
            <div>
              <BlurFadeReveal>
                <p className="text-[13px] text-black/50 mb-1">
                  Verified Placement History
                </p>
              </BlurFadeReveal>
              <EditorialMaskReveal
                as="h3"
                text="Recent Private Closings"
                className="text-[24px] sm:text-[28px] tracking-tight text-black"
              />
            </div>
            <BlurFadeReveal delay={0.1}>
              <p className="text-[14px] text-black/55">
                Selected confidential transactions completed across 2025–2026
              </p>
            </BlurFadeReveal>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-t border-b border-black/15 text-[12px] text-black/50">
                  <th className="py-3 pr-4 font-normal">Residence</th>
                  <th className="py-3 px-4 font-normal">Market</th>
                  <th className="py-3 px-4 font-normal">Structure</th>
                  <th className="py-3 px-4 font-normal text-right">
                    Time to Match
                  </th>
                  <th className="py-3 pl-4 font-normal text-right">
                    Closed Price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-[15px]">
                {RECENT_CLOSINGS.map((row, idx) => (
                  <motion.tr
                    key={row.residence}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: EDITORIAL_EASE,
                    }}
                    className="transition-colors duration-200 hover:bg-[#F7F6F3]"
                  >
                    <td className="py-4 pr-4 text-black whitespace-nowrap">
                      {row.residence}
                    </td>
                    <td className="py-4 px-4 text-black/65 whitespace-nowrap">
                      {row.market}
                    </td>
                    <td className="py-4 px-4 text-black/65 whitespace-nowrap">
                      {row.structure}
                    </td>
                    <td className="py-4 px-4 text-black/75 text-right tabular-nums whitespace-nowrap">
                      {row.daysToMatch}
                    </td>
                    <td className="py-4 pl-4 text-black text-right tabular-nums whitespace-nowrap">
                      {row.closedPrice}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <HairlineRule />

        {/* Attributable Client Notes */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {CLIENT_NOTES.map((note, idx) => (
            <BlurFadeReveal key={note.name} delay={idx * 0.1}>
              <blockquote className="h-full border border-black/10 bg-[#FAFAFA] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-black/30">
                <p className="text-[17px] leading-relaxed text-black/85">
                  &ldquo;{note.quote}&rdquo;
                </p>
                <footer className="text-[14px] text-black/60">
                  <span className="text-black">{note.name}</span> &middot;{' '}
                  {note.role} &middot; {note.market}
                </footer>
              </blockquote>
            </BlurFadeReveal>
          ))}
        </div>

        <HairlineRule />

        {/* Buyer vs Seller Mandates */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <BlurFadeReveal>
            <div className="h-full border border-black/10 p-7 sm:p-9 flex flex-col justify-between bg-white transition-colors duration-200 hover:border-black/35">
              <div>
                <p className="text-[13px] text-black/50 mb-2">Acquisitions</p>
                <h3
                  className="text-[26px] tracking-tight text-black mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Buyer Representation
                </h3>
                <p className="text-[15px] leading-relaxed text-black/75 mb-6">
                  For collectors, founders, and family offices seeking turnkey
                  modernist homes or landmark lofts before public syndication.
                </p>
                <ul className="space-y-2.5 text-[15px] text-black/80">
                  <li>&mdash; Curated off-market sourcing across 4 global desks</li>
                  <li>
                    &mdash; Independent envelope, lighting, and structural audits
                  </li>
                  <li>
                    &mdash; Confidential entity structuring and principal
                    negotiation
                  </li>
                </ul>
              </div>
              <div className="pt-8">
                {onSelectIntent ? (
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectIntent('viewing')}
                    className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-6 py-2.5 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap cursor-pointer"
                  >
                    Initiate acquisition brief
                  </motion.button>
                ) : (
                  <Link
                    href="/contact?intent=viewing"
                    className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-6 py-2.5 hover:bg-black/80 transition-colors duration-200 whitespace-nowrap"
                  >
                    Initiate acquisition brief
                  </Link>
                )}
              </div>
            </div>
          </BlurFadeReveal>

          <BlurFadeReveal delay={0.1}>
            <div className="h-full border border-black/10 p-7 sm:p-9 flex flex-col justify-between bg-[#F7F6F3] transition-colors duration-200 hover:border-black/35">
              <div>
                <p className="text-[13px] text-black/50 mb-2">Dispositions</p>
                <h3
                  className="text-[26px] tracking-tight text-black mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Seller Mandates
                </h3>
                <p className="text-[15px] leading-relaxed text-black/75 mb-6">
                  Bespoke editorial positioning and quiet buyer matching designed
                  to achieve benchmark pricing without unnecessary public
                  exposure.
                </p>
                <ul className="space-y-2.5 text-[15px] text-black/80">
                  <li>
                    &mdash; Architectural monograph photography &amp; private film
                  </li>
                  <li>
                    &mdash; NDA-gated digital dossiers for qualified principals
                  </li>
                  <li>
                    &mdash; Controlled private previews led by senior partners
                  </li>
                </ul>
              </div>
              <div className="pt-8">
                {onSelectIntent ? (
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectIntent('sell')}
                    className="inline-flex items-center justify-center bg-white text-black border border-black/20 rounded-full text-[14px] px-6 py-2.5 hover:bg-black hover:text-white transition-colors duration-200 whitespace-nowrap cursor-pointer"
                  >
                    Request confidential valuation
                  </motion.button>
                ) : (
                  <Link
                    href="/contact?intent=sell"
                    className="inline-flex items-center justify-center bg-white text-black border border-black/20 rounded-full text-[14px] px-6 py-2.5 hover:bg-black hover:text-white transition-colors duration-200 whitespace-nowrap"
                  >
                    Request confidential valuation
                  </Link>
                )}
              </div>
            </div>
          </BlurFadeReveal>
        </div>
      </div>
    </section>
  );
}
