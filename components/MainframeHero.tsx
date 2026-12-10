'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { useTypewriter } from '@/hooks/useTypewriter';
import { CONTACT_EMAIL } from '@/lib/real-estate-data';
import ScrubBackgroundVideo from './ScrubBackgroundVideo';
import { useSiteReady } from './SiteShell';
import { EDITORIAL_EASE, EditorialMarqueeStrip } from './MotionPrimitives';
import PenthouseShowcaseSection from './sections/PenthouseShowcaseSection';
import ListingsSection from './sections/ListingsSection';
import type { ContactIntent } from './sections/ContactSection';

const GallerySection = dynamic(() => import('./sections/GallerySection'));
const NeighborhoodsSection = dynamic(
  () => import('./sections/NeighborhoodsSection')
);
const AdvisorySection = dynamic(() => import('./sections/AdvisorySection'));
const FinancingToolsSection = dynamic(
  () => import('./sections/FinancingToolsSection')
);
const JournalSection = dynamic(() => import('./sections/JournalSection'));
const ContactSection = dynamic(() => import('./sections/ContactSection'));

const HERO_PROMPT =
  'Glad you stopped in. Rare spaces tend to find us. Now, where are we moving you?';

const HERO_PILLS = [
  { label: 'Browse exclusive listings', action: 'listings' as const },
  { label: 'Schedule a private tour', action: 'viewing' as const },
  { label: 'List your property', action: 'sell' as const },
  { label: 'See how we advise', action: 'advisory' as const },
];

export default function MainframeHero() {
  const siteReady = useSiteReady();
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [contactState, setContactState] = useState<{
    version: number;
    intent: ContactIntent;
    note: string;
  }>({ version: 0, intent: 'viewing', note: '' });

  const { displayed, done } = useTypewriter(HERO_PROMPT, 38, 220, siteReady);

  useEffect(() => {
    if (!siteReady) return;
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 360);
    return () => clearTimeout(timer);
  }, [siteReady]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const jumpToContact = (intent: ContactIntent, propertyLabel?: string) => {
    setContactState((prev) => ({
      version: prev.version + 1,
      intent,
      note: propertyLabel
        ? `Inquiring about: ${propertyLabel}\n\nPreferred timing: `
        : '',
    }));
    scrollToSection('#contact');
  };

  const handleHeroPillClick = (action: (typeof HERO_PILLS)[number]['action']) => {
    if (action === 'listings') {
      scrollToSection('#listings');
    } else if (action === 'advisory') {
      scrollToSection('#advisory');
    } else {
      jumpToContact(action);
    }
  };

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
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <div id="top" className="w-full bg-white overflow-x-clip">
      {/* 1. Full-Screen Mouse- & Touch-Scrubbed Hero Section */}
      <section className="relative h-[100dvh] min-h-[580px] w-full overflow-hidden bg-[#090B0E]">
        <ScrubBackgroundVideo />

        <div className="relative z-[1] h-full flex flex-col justify-end pb-10 sm:pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10">
          <div className="max-w-xl relative z-10">
            {/* Typewriter text */}
            <p
              className="text-white mb-5 sm:mb-6 font-normal"
              style={{
                fontSize: 'clamp(18px, 4vw, 26px)',
                lineHeight: 1.35,
                minHeight: '54px',
              }}
            >
              {displayed}
              {!done && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px]"
                  style={{ animation: 'blink 1s step-end infinite' }}
                />
              )}
            </p>

            {/* Staggered tactile action pill buttons */}
            <div className="flex flex-wrap gap-y-1">
              {HERO_PILLS.map((pill, index) => (
                <motion.button
                  key={pill.label}
                  type="button"
                  onClick={() => handleHeroPillClick(pill.action)}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={
                    pillsVisible
                      ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                      : { opacity: 0, y: 12, filter: 'blur(4px)' }
                  }
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: pillsVisible ? index * 0.055 : 0,
                    ease: EDITORIAL_EASE,
                  }}
                  className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  {pill.label}
                </motion.button>
              ))}

              {/* Outline pill button with 12x12 overlapping-rectangles copy icon */}
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy ${CONTACT_EMAIL} to clipboard`}
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={
                  pillsVisible
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : { opacity: 0, y: 12, filter: 'blur(4px)' }
                }
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: pillsVisible ? HERO_PILLS.length * 0.055 : 0,
                  ease: EDITORIAL_EASE,
                }}
                className="inline-flex items-center justify-center text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap gap-2 sm:gap-3 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
              >
                <span>
                  {copied ? (
                    <>
                      Copied:{' '}
                      <span className="underline underline-offset-1">
                        {CONTACT_EMAIL}
                      </span>
                    </>
                  ) : (
                    <>
                      Reach us:{' '}
                      <span className="underline underline-offset-1">
                        {CONTACT_EMAIL}
                      </span>
                    </>
                  )}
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
            </div>
          </div>

          {/* Animated scroll cue */}
          <motion.button
            type="button"
            onClick={() => scrollToSection('#showcase')}
            aria-label="Scroll to penthouse film showcase"
            initial={{ opacity: 0, y: 10 }}
            animate={pillsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.35, ease: EDITORIAL_EASE }}
            className="hidden sm:inline-flex items-center gap-2.5 absolute bottom-7 right-8 z-10 text-[14px] text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 4, 0] }}
              transition={{
                duration: 1.9,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              &darr;
            </motion.span>
          </motion.button>
        </div>
      </section>

      {/* Mainframe-styled architectural kinetic band bridging hero to showcase */}
      <EditorialMarqueeStrip />

      {/* Full Scrollable Multi-Section Architectural Real Estate Website */}
      <main>
        <PenthouseShowcaseSection
          onExploreListings={() => scrollToSection('#listings')}
          onBookViewing={(propertyName) =>
            jumpToContact('viewing', propertyName)
          }
        />

        <ListingsSection
          onBookProperty={(propertyName) =>
            jumpToContact('viewing', propertyName)
          }
        />

        <GallerySection />

        <NeighborhoodsSection
          onRequestDossier={(label) => jumpToContact('viewing', label)}
        />

        <AdvisorySection onSelectIntent={(intent) => jumpToContact(intent)} />

        <FinancingToolsSection
          onSendBrief={(summary) => jumpToContact('viewing', summary)}
        />

        <JournalSection
          onRequestBriefing={(title) => jumpToContact('viewing', title)}
        />

        <ContactSection
          key={contactState.version}
          initialIntent={contactState.intent}
          initialNote={contactState.note}
        />
      </main>
    </div>
  );
}
