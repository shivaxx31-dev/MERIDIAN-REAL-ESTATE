'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.05 as const,
};

/**
 * Razor-thin scroll progress hairline pinned to the very top of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-black mix-blend-difference pointer-events-none"
    />
  );
}

/**
 * Masked display-typography entrance inspired by Swiss editorial layouts.
 * Observes the outer heading container so off-screen translated child words always trigger reliably.
 */
export function EditorialMaskReveal({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const words = text.split(' ');

  return (
    <div ref={containerRef}>
      <Tag
        className={className}
        style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
      >
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.26em] last:mr-0"
          >
            <motion.span
              className="inline-block will-change-[transform,opacity,filter]"
              initial={{ y: '105%', opacity: 0, filter: 'blur(6px)' }}
              animate={
                isInView
                  ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                  : { y: '105%', opacity: 0, filter: 'blur(6px)' }
              }
              transition={{
                duration: 0.78,
                delay: delay + index * 0.05,
                ease: EDITORIAL_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

/**
 * Mainframe-signature atmospheric blur-to-sharp reveal for editorial prose, kickers, and cards.
 */
export function BlurFadeReveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  blur = 6,
  duration = 0.78,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: number;
  duration?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  return (
    <motion.div
      ref={containerRef}
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      animate={
        isInView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y, filter: `blur(${blur}px)` }
      }
      transition={{
        duration,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Precision 1px architectural hairline that draws smoothly left-to-right on enter.
 */
export function HairlineRule({
  tone = 'dark',
  className = '',
  delay = 0.05,
}: {
  tone?: 'dark' | 'light';
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={`h-px w-full origin-left ${
        tone === 'light' ? 'bg-white/15' : 'bg-black/10'
      } ${className}`}
    />
  );
}

/**
 * Scroll-linked parallax frame for architectural photography.
 * Pure GPU transform on inner plate; overflow hidden prevents layout shift.
 */
export function ParallaxFrame({
  children,
  className = '',
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.985 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div style={{ y }} className="h-full w-full scale-[1.08] will-change-transform">
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Smoothly rolls numeric figures into view when entering the viewport.
 */
export function AnimatedMetricValue({
  value,
  className = '',
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;

    const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = Number.parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const padZero = numStr.length > 1 && numStr.startsWith('0') && decimals === 0;
    const duration = 900;
    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Exponential ease-out
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = target * eased;

      let formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : String(Math.round(current));

      if (padZero) {
        formatted = formatted.padStart(numStr.length, '0');
      }

      setDisplay(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <p
      ref={ref}
      className={className}
      style={{ fontFamily: 'var(--font-heading)' }}
    >
      {display}
    </p>
  );
}

/**
 * Mainframe-inspired architectural marquee strip unifying the monochrome Swiss language.
 */
const MARQUEE_ITEMS = [
  'Meridian® Private Advisory',
  'SoHo & Tribeca',
  'Cap d’Antibes',
  'Kensington',
  'Big Sur',
  'Off-Market Architectural Mandates',
  'A.R.I.A. Private Desk',
];

export function EditorialMarqueeStrip() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden bg-[#0A0B0D] text-white border-y border-white/10 py-4 select-none"
    >
      <div className="editorial-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center text-[14px] sm:text-[15px] tracking-tight text-white/80 whitespace-nowrap"
              >
                <span className="px-6">{item}</span>
                <span className="text-white/40 text-[16px]">&#x2733;&#xFE0E;</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
