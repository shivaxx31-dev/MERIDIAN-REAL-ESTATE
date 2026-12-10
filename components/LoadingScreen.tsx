'use client';

import { useEffect, useRef, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [exiting, setExiting] = useState(false);
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (numberRef.current) numberRef.current.textContent = '100';
      if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
      const exitTimer = setTimeout(() => setExiting(true), 120);
      const doneTimer = setTimeout(() => onComplete(), 320);
      return () => {
        clearTimeout(exitTimer);
        clearTimeout(doneTimer);
      };
    }

    const durationMs = 650;
    const startTime = performance.now();
    let frameId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | null = null;
    let finishTimer: ReturnType<typeof setTimeout> | null = null;

    // Update DOM directly inside rAF so zero React re-renders happen while assets load
    const tick = (now: number) => {
      const linear = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - linear, 3);
      const value = Math.round(eased * 100);

      if (numberRef.current) {
        numberRef.current.textContent = String(value).padStart(2, '0');
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }
      if (value === 100 && statusRef.current) {
        statusRef.current.textContent = 'Entering Meridian';
      }

      if (linear < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        exitTimer = setTimeout(() => {
          setExiting(true);
          finishTimer = setTimeout(() => {
            onComplete();
          }, 360);
        }, 60);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      if (exitTimer !== null) clearTimeout(exitTimer);
      if (finishTimer !== null) clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Meridian Real Estate"
      className="fixed inset-0 z-50 h-[100dvh] bg-[#0A0A0A] text-white flex flex-col justify-between px-5 sm:px-8 py-5 sm:py-6 select-none"
      style={{
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'translate3d(0, -12px, 0)' : 'translate3d(0, 0, 0)',
        transition:
          'opacity 0.36s cubic-bezier(0.16, 1, 0.3, 1), transform 0.36s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: exiting ? 'none' : 'auto',
      }}
    >
      {/* Top lockup */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className="text-[21px] sm:text-[26px] tracking-tight text-white leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Meridian&reg;
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-white leading-none tracking-[-0.02em]"
          >
            &#x2733;&#xFE0E;
          </span>
        </div>
        <span className="text-[13px] sm:text-[14px] text-white/55">
          Architectural Real Estate
        </span>
      </div>

      {/* Center typographic progress */}
      <div className="w-full max-w-2xl mx-auto flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <span
            className="text-white tracking-tight leading-none tabular-nums"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(54px, 11vw, 118px)',
            }}
          >
            <span ref={numberRef}>00</span>
            <span className="text-white/40 text-[0.42em] align-top ml-1">%</span>
          </span>
          <span ref={statusRef} className="text-[13px] sm:text-[15px] text-white/60">
            Preparing residence portfolio
          </span>
        </div>

        {/* Hairline progress bar */}
        <div className="w-full h-[1px] bg-white/15 overflow-hidden">
          <div
            ref={barRef}
            className="h-full bg-white origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>

      {/* Bottom quiet metadata */}
      <div className="flex items-center justify-between text-[13px] text-white/45">
        <span>Private Brokerage &amp; Advisory</span>
        <span>New York &middot; Malibu &middot; London</span>
      </div>
    </div>
  );
}
