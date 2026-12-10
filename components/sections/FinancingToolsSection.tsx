'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import ArchitecturalPlate from '@/components/ArchitecturalPlate';
import {
  BlurFadeReveal,
  EDITORIAL_EASE,
  EditorialMaskReveal,
  HairlineRule,
  ParallaxFrame,
} from '@/components/MotionPrimitives';
import { RESIDENCE_LISTINGS } from '@/lib/real-estate-data';

interface FinancingToolsSectionProps {
  onSendBrief?: (summary: string) => void;
}

function formatUSD(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function FinancingToolsSection({
  onSendBrief,
}: FinancingToolsSectionProps) {
  const [price, setPrice] = useState(14900000);
  const [downPercent, setDownPercent] = useState(35);
  const [rate, setRate] = useState(5.65);
  const [years, setYears] = useState<15 | 30>(30);

  const metrics = useMemo(() => {
    const downPayment = Math.round((price * downPercent) / 100);
    const loanPrincipal = Math.max(price - downPayment, 0);
    const monthlyRate = rate / 100 / 12;
    const totalPayments = years * 12;

    const monthlyPI =
      monthlyRate === 0
        ? loanPrincipal / totalPayments
        : (loanPrincipal *
            (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
          (Math.pow(1 + monthlyRate, totalPayments) - 1);

    const estMonthlyTaxAndCommon = Math.round((price * 0.0085) / 12);
    const totalMonthly = Math.round(monthlyPI) + estMonthlyTaxAndCommon;

    return {
      downPayment,
      loanPrincipal,
      monthlyPI: Math.round(monthlyPI),
      estMonthlyTaxAndCommon,
      totalMonthly,
    };
  }, [price, downPercent, rate, years]);

  const briefSummary = `Acquisition Financing Brief — Price: ${formatUSD(
    price
  )}, Down Payment: ${downPercent}% (${formatUSD(
    metrics.downPayment
  )}), Rate: ${rate.toFixed(2)}% (${years}yr), Est. Monthly Carry: ${formatUSD(
    metrics.totalMonthly
  )}`;

  return (
    <section
      id="calculator"
      className="bg-[#F7F6F3] text-black py-20 sm:py-28 border-t border-black/10 scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10">
        {/* Header */}
        <div className="pb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <BlurFadeReveal>
              <p className="text-[14px] text-black/55 mb-3">
                Private Banking &amp; Carrying Desk
              </p>
            </BlurFadeReveal>
            <EditorialMaskReveal
              as="h2"
              text="Acquisition & carrying cost estimator."
              className="text-[clamp(30px,4.5vw,50px)] leading-[1.08] tracking-tight text-black"
            />
          </div>
          <BlurFadeReveal delay={0.14}>
            <p className="max-w-md text-[16px] leading-relaxed text-black/65 lg:text-right">
              Model equity allocation and private-bank debt service across any
              Meridian mandate before scheduling a confidential preview.
            </p>
          </BlurFadeReveal>
        </div>

        <HairlineRule />

        {/* Preset Residence Selector */}
        <BlurFadeReveal
          delay={0.08}
          className="py-6 flex flex-wrap items-center gap-2"
        >
          <span className="text-[13px] text-black/55 mr-2">
            Load residence price:
          </span>
          {RESIDENCE_LISTINGS.slice(0, 4).map((listing) => {
            const selected = price === listing.priceValue;
            return (
              <motion.button
                key={listing.id}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setPrice(listing.priceValue)}
                className={`relative inline-flex items-center justify-center rounded-full text-[13px] px-4 py-1.5 whitespace-nowrap border transition-colors duration-200 cursor-pointer ${
                  selected
                    ? 'text-white border-black'
                    : 'bg-white text-black border-black/15 hover:border-black'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="calc-preset-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-black"
                  />
                )}
                <span className="relative z-10">
                  {listing.name.split('—')[0].trim()} &middot; {listing.price}
                </span>
              </motion.button>
            );
          })}
        </BlurFadeReveal>

        <HairlineRule delay={0.1} />

        {/* 2-Column Interactive Calculator + Architectural Visual */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Controls & Live Output */}
          <BlurFadeReveal className="lg:col-span-7 flex">
            <div className="w-full bg-white border border-black/10 p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                {/* Price Slider */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="calc-price"
                      className="text-[14px] text-black/65"
                    >
                      Acquisition Price
                    </label>
                    <span className="text-[20px] text-black tabular-nums">
                      {formatUSD(price)}
                    </span>
                  </div>
                  <input
                    id="calc-price"
                    type="range"
                    min={5000000}
                    max={28000000}
                    step={250000}
                    value={price}
                    onChange={(event) => setPrice(Number(event.target.value))}
                    className="meridian-slider w-full cursor-pointer"
                  />
                </div>

                {/* Down Payment Slider */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="calc-down"
                      className="text-[14px] text-black/65"
                    >
                      Equity Down Payment
                    </label>
                    <span className="text-[18px] text-black tabular-nums">
                      {downPercent}% &middot; {formatUSD(metrics.downPayment)}
                    </span>
                  </div>
                  <input
                    id="calc-down"
                    type="range"
                    min={20}
                    max={70}
                    step={5}
                    value={downPercent}
                    onChange={(event) =>
                      setDownPercent(Number(event.target.value))
                    }
                    className="meridian-slider w-full cursor-pointer"
                  />
                </div>

                {/* Interest Rate & Term */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-2.5">
                      <label
                        htmlFor="calc-rate"
                        className="text-[14px] text-black/65"
                      >
                        Private-Bank Rate
                      </label>
                      <span className="text-[18px] text-black tabular-nums">
                        {rate.toFixed(2)}%
                      </span>
                    </div>
                    <input
                      id="calc-rate"
                      type="range"
                      min={4.25}
                      max={7.5}
                      step={0.05}
                      value={rate}
                      onChange={(event) => setRate(Number(event.target.value))}
                      className="meridian-slider w-full cursor-pointer"
                    />
                  </div>

                  <div>
                    <p className="text-[14px] text-black/65 mb-2">
                      Amortization
                    </p>
                    <div className="flex items-center gap-2">
                      {([15, 30] as const).map((term) => {
                        const active = years === term;
                        return (
                          <button
                            key={term}
                            type="button"
                            onClick={() => setYears(term)}
                            className={`relative flex-1 rounded-full py-2 text-[14px] tabular-nums border transition-colors cursor-pointer ${
                              active
                                ? 'text-white border-black'
                                : 'bg-white text-black border-black/15 hover:border-black'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="calc-term-pill"
                                transition={{
                                  type: 'spring',
                                  stiffness: 360,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-full bg-black"
                              />
                            )}
                            <span className="relative z-10">{term} Years</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Output Ledger */}
              <div className="pt-6 border-t border-black/10 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <p className="text-[12px] text-black/50">
                      Est. Monthly Carry
                    </p>
                    <motion.p
                      key={metrics.totalMonthly}
                      initial={{ opacity: 0.55, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="mt-1 text-[28px] leading-none text-black tabular-nums"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {formatUSD(metrics.totalMonthly)}
                    </motion.p>
                  </div>
                  <div>
                    <p className="text-[12px] text-black/50">
                      Principal &amp; Interest
                    </p>
                    <p className="mt-1 text-[20px] leading-none text-black tabular-nums pt-1">
                      {formatUSD(metrics.monthlyPI)}/mo
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-black/50">
                      Financed Principal
                    </p>
                    <p className="mt-1 text-[20px] leading-none text-black tabular-nums pt-1">
                      {formatUSD(metrics.loanPrincipal)}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[13px] text-black/50">
                    Includes estimated taxes &amp; common charges (0.85% p.a.).
                  </span>
                  {onSendBrief ? (
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onSendBrief(briefSummary)}
                      className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/80 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Share brief with advisor
                    </motion.button>
                  ) : (
                    <Link
                      href={`/contact?intent=viewing&property=${encodeURIComponent(
                        briefSummary
                      )}`}
                      className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/80 transition-colors whitespace-nowrap"
                    >
                      Share brief with advisor
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </BlurFadeReveal>

          {/* Right Architectural Photograph with Parallax */}
          <BlurFadeReveal delay={0.12} className="lg:col-span-5 flex">
            <div className="w-full flex flex-col justify-between border border-black/10 bg-white overflow-hidden">
              <ParallaxFrame
                offset={16}
                className="aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[280px]"
              >
                <ArchitecturalPlate
                  mediaKey="wellness"
                  alt="Subterranean travertine lap pool sanctuary"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full"
                />
              </ParallaxFrame>
              <div className="p-6 border-t border-black/10">
                <p className="text-[12px] text-black/50">
                  Private Banking Desk &middot; Cross-Border Structuring
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-black/80">
                  Our partners work alongside leading private banks in New York,
                  Zurich, and London for asset-backed liquidity and confidential
                  LLC acquisition structures.
                </p>
              </div>
            </div>
          </BlurFadeReveal>
        </div>
      </div>
    </section>
  );
}
