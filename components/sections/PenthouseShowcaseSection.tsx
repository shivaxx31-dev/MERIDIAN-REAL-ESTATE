'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  BlurFadeReveal,
  EDITORIAL_EASE,
  EditorialMaskReveal,
  HairlineRule,
} from '@/components/MotionPrimitives';
import {
  PENTHOUSE_SHOWCASE_MOBILE_VIDEO_PATH,
  PENTHOUSE_SHOWCASE_POSTER_PATH,
  PENTHOUSE_SHOWCASE_VIDEO_PATH,
} from '@/lib/real-estate-data';

interface PenthouseShowcaseSectionProps {
  onExploreListings?: () => void;
  onBookViewing?: (propertyName: string) => void;
}

export default function PenthouseShowcaseSection({
  onExploreListings,
  onBookViewing,
}: PenthouseShowcaseSectionProps) {
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  const videoSrc = isMobile
    ? PENTHOUSE_SHOWCASE_MOBILE_VIDEO_PATH
    : PENTHOUSE_SHOWCASE_VIDEO_PATH;

  // Defer downloading the below-the-fold video until the user approaches this section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldLoadVideo) return;

    if (typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setShouldLoadVideo(true));
      return () => cancelAnimationFrame(frame);
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );

    preloadObserver.observe(section);
    return () => preloadObserver.disconnect();
  }, [shouldLoadVideo]);

  // Auto-play smoothly when in view and pause off-screen to preserve 60fps scrolling
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || !shouldLoadVideo) return;

    const tryPlay = () => {
      if (userPaused) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay policy fallback handled gracefully by poster + Play button
        });
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [userPaused, shouldLoadVideo, videoSrc]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!shouldLoadVideo) {
      setShouldLoadVideo(true);
      setUserPaused(false);
      return;
    }

    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-label="428 Mercer Sky Penthouse Film Showcase"
      className="relative min-h-[82dvh] sm:min-h-[92dvh] w-full overflow-hidden bg-[#0A0B0D] text-white flex flex-col justify-between scroll-mt-16"
    >
      {/* Full-Bleed Looped Penthouse Film (first 3s removed, lazy-loaded near viewport) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
      >
        <video
          ref={videoRef}
          src={shouldLoadVideo ? videoSrc : undefined}
          poster={PENTHOUSE_SHOWCASE_POSTER_PATH}
          autoPlay={shouldLoadVideo}
          muted
          loop
          playsInline
          preload={shouldLoadVideo ? 'metadata' : 'none'}
          className="h-full w-full object-cover object-center transform-gpu"
        />
        {/* Measured scrims ensuring crisp text contrast across bright twilight interiors */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
      </div>

      {/* Top Editorial Caption Strip */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 md:px-10 pt-14 sm:pt-20">
        <BlurFadeReveal className="flex flex-wrap items-center justify-between gap-4 pb-5 text-[13px] sm:text-[14px] text-white/75">
          <span className="inline-flex items-center gap-2">
            <span>Featured Residence Film</span>
            <span aria-hidden="true">&#x2733;&#xFE0E;</span>
            <span className="tabular-nums">01</span>
          </span>
          <span>428 Mercer Sky Penthouse &middot; SoHo, New York</span>
        </BlurFadeReveal>
        <HairlineRule tone="light" />
      </div>

      {/* Bottom Architectural Story & Mainframe Action Pills */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 md:px-10 pb-12 sm:pb-20 pt-20 sm:pt-24">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <BlurFadeReveal blur={10} duration={1.1}>
              <p className="text-[17px] sm:text-[21px] text-white/85 mb-3">
                54th Floor Full-Span Twilight Interior
              </p>
            </BlurFadeReveal>

            <EditorialMaskReveal
              as="h2"
              text="Living quietly above the city grid."
              className="text-[clamp(30px,5vw,58px)] leading-[1.06] tracking-tight text-white"
            />

            <BlurFadeReveal delay={0.14}>
              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] sm:text-[15px] text-white/75">
                <span className="tabular-nums">$14,900,000</span>
                <span aria-hidden="true">&middot;</span>
                <span className="tabular-nums">4,850 sq ft</span>
                <span aria-hidden="true">&middot;</span>
                <span className="tabular-nums">4 Bed / 4.5 Bath</span>
                <span aria-hidden="true">&middot;</span>
                <span>Atelier K. Lindholm</span>
              </div>
            </BlurFadeReveal>

            <BlurFadeReveal
              delay={0.22}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                onClick={() => onBookViewing?.('428 Mercer Sky Penthouse')}
                className="inline-flex items-center justify-center bg-white text-black border border-white rounded-full text-[14px] sm:text-[15px] px-5 py-2.5 sm:py-2 whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
              >
                Schedule private viewing
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                onClick={onExploreListings}
                className="inline-flex items-center justify-center bg-transparent text-white border border-white/60 rounded-full text-[14px] sm:text-[15px] px-5 py-2.5 sm:py-2 whitespace-nowrap hover:bg-white hover:text-black hover:border-white transition-colors duration-200 cursor-pointer"
              >
                Explore all listings
              </motion.button>
            </BlurFadeReveal>
          </div>

          <BlurFadeReveal delay={0.26} className="lg:self-end">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={togglePlayback}
              aria-pressed={userPaused}
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-sm px-4 py-2 sm:py-1.5 text-[13px] text-white/90 hover:bg-white hover:text-black hover:border-white transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              {userPaused ? 'Play film' : 'Pause film'}
            </motion.button>
          </BlurFadeReveal>
        </div>
      </div>
    </section>
  );
}
