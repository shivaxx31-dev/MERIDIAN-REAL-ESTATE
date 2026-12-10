'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'motion/react';
import LoadingScreen from './LoadingScreen';
import Navbar from './Navbar';
import {
  BlurFadeReveal,
  EDITORIAL_EASE,
  HairlineRule,
  ScrollProgressBar,
} from './MotionPrimitives';
import { CONTACT_EMAIL } from '@/lib/real-estate-data';

const SiteReadyContext = createContext<boolean>(false);

export function useSiteReady() {
  return useContext(SiteReadyContext);
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const [siteReady, setSiteReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLoadingComplete = useCallback(() => {
    setSiteReady(true);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current !== null) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <SiteReadyContext.Provider value={siteReady}>
        {!siteReady && <LoadingScreen onComplete={handleLoadingComplete} />}

        <ScrollProgressBar />
        <Navbar />

        {children}

        <footer className="bg-[#0A0B0D] text-white border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10 pt-16 sm:pt-24 pb-12">
            {/* Top Editorial Statement Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14">
              <div className="lg:col-span-7 space-y-5">
                <BlurFadeReveal blur={10} duration={1.1}>
                  <p className="text-[18px] sm:text-[22px] leading-snug text-white/75">
                    Private Architectural Real Estate &middot; Est. New York
                  </p>
                </BlurFadeReveal>

                <BlurFadeReveal delay={0.08}>
                  <Link
                    href="/"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="group inline-flex items-center gap-4 text-[clamp(44px,7.5vw,84px)] leading-none tracking-tight text-white"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    <span>Meridian&reg;</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-500 ease-out group-hover:rotate-180"
                    >
                      &#x2733;&#xFE0E;
                    </span>
                  </Link>
                </BlurFadeReveal>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-end lg:items-end gap-5">
                <BlurFadeReveal delay={0.14} className="lg:text-right">
                  <p className="text-[15px] leading-relaxed text-white/65 max-w-sm">
                    Discreet acquisition and disposition mandates across New York,
                    Coastal California, London, and the Côte d’Azur.
                  </p>
                </BlurFadeReveal>

                <BlurFadeReveal delay={0.2}>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                    onClick={handleCopyEmail}
                    aria-label={`Copy ${CONTACT_EMAIL} to clipboard`}
                    className="inline-flex items-center justify-center text-white bg-transparent border border-white/40 rounded-full text-[14px] px-5 py-2 whitespace-nowrap gap-2.5 hover:bg-white hover:text-black hover:border-white transition-colors duration-200 cursor-pointer"
                  >
                    <span>
                      {copied ? 'Copied:' : 'Direct desk:'}{' '}
                      <span className="underline underline-offset-2">
                        {CONTACT_EMAIL}
                      </span>
                    </span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <rect
                        x="4"
                        y="4"
                        width="6.5"
                        height="6.5"
                        rx="1"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M8 4V2.5C8 1.94772 7.55228 1.5 7 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V7C1.5 7.55228 1.94772 8 2.5 8H4"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </motion.button>
                </BlurFadeReveal>
              </div>
            </div>

            <HairlineRule tone="light" />

            {/* Bottom Navigation & Quiet Copyright Row */}
            <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-[14px]">
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/70"
              >
                <Link
                  href="/listings"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  Listings
                </Link>
                <Link
                  href="/neighborhoods"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  Neighborhoods
                </Link>
                <Link
                  href="/advisory"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  Advisory
                </Link>
                <Link
                  href="/journal"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  Journal
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  Book a viewing
                </Link>
              </nav>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/50">
                <span>&copy; 2026 Meridian Architectural Estates</span>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="text-white/75 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Back to top &uarr;
                </button>
              </div>
            </div>
          </div>
        </footer>
      </SiteReadyContext.Provider>
    </MotionConfig>
  );
}
