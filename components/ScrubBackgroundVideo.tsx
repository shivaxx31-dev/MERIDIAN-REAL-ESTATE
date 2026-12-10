'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  HERO_POSTER_PATH,
  HERO_VIDEO_MOBILE_PATH,
  HERO_VIDEO_PATH,
} from '@/lib/real-estate-data';

const INITIAL_PROGRESS = 0.42; // Starts looking straight forward at the camera
const SEEK_EPSILON = 0.01;
const LERP_FACTOR = 0.14;

export default function ScrubBackgroundVideo() {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef<number>(0);
  const smoothedTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const isVisibleRef = useRef<boolean>(true);
  const rafIdRef = useRef<number | null>(null);

  const videoSrc = isMobile ? HERO_VIDEO_MOBILE_PATH : HERO_VIDEO_PATH;

  const commitSeek = useCallback((video: HTMLVideoElement, nextTime: number) => {
    if (Math.abs(video.currentTime - nextTime) <= SEEK_EPSILON) {
      isSeekingRef.current = false;
      return;
    }
    isSeekingRef.current = true;
    video.currentTime = nextTime;
  }, []);

  const stopLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const scheduleLoop = useCallback(() => {
    if (rafIdRef.current !== null || !isVisibleRef.current) return;

    const step = () => {
      const video = videoRef.current;
      if (
        !video ||
        !isVisibleRef.current ||
        video.readyState < 1 ||
        !Number.isFinite(video.duration) ||
        video.duration <= 0
      ) {
        rafIdRef.current = null;
        return;
      }

      const diff = targetTimeRef.current - smoothedTimeRef.current;

      if (Math.abs(diff) <= 0.004) {
        smoothedTimeRef.current = targetTimeRef.current;
        if (
          !isSeekingRef.current &&
          Math.abs(video.currentTime - smoothedTimeRef.current) > SEEK_EPSILON
        ) {
          commitSeek(video, smoothedTimeRef.current);
        }
        rafIdRef.current = null;
        return;
      }

      smoothedTimeRef.current += diff * LERP_FACTOR;

      if (
        !isSeekingRef.current &&
        Math.abs(video.currentTime - smoothedTimeRef.current) > SEEK_EPSILON
      ) {
        commitSeek(video, smoothedTimeRef.current);
      }

      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);
  }, [commitSeek]);

  const handleSeeked = useCallback(() => {
    isSeekingRef.current = false;
    const video = videoRef.current;
    if (!video || !isVisibleRef.current) return;

    if (Math.abs(video.currentTime - smoothedTimeRef.current) > SEEK_EPSILON) {
      commitSeek(video, smoothedTimeRef.current);
    }
  }, [commitSeek]);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    if (Number.isFinite(video.duration) && video.duration > 0) {
      const initialTime = video.duration * INITIAL_PROGRESS;
      targetTimeRef.current = initialTime;
      smoothedTimeRef.current = initialTime;
      commitSeek(video, initialTime);
    }
  }, [commitSeek]);

  // Pause scrubbing whenever the hero scrolls out of view
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = Boolean(entry?.isIntersecting);
        if (!isVisibleRef.current) {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [stopLoop]);

  useEffect(() => {
    const scrubToClientX = (clientX: number) => {
      if (!isVisibleRef.current) return;

      const video = videoRef.current;
      if (
        !video ||
        video.readyState < 1 ||
        !Number.isFinite(video.duration) ||
        video.duration <= 0 ||
        window.innerWidth <= 0
      ) {
        return;
      }

      // Direct horizontal position mapping:
      // Left edge (0%) -> looking left; Center & Right (40%-100%) -> looking straight forward & later forward-gaze frames
      const ratio = Math.min(Math.max(clientX / window.innerWidth, 0), 1);
      targetTimeRef.current = ratio * (video.duration - 0.05);

      scheduleLoop();
    };

    const handleMouseMove = (event: MouseEvent) => {
      scrubToClientX(event.clientX);
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) {
        scrubToClientX(touch.clientX);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      stopLoop();
    };
  }, [scheduleLoop, stopLoop]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#090B0E]"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        poster={HERO_POSTER_PATH}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onSeeked={handleSeeked}
        className="h-full w-full object-cover object-[66%_center] sm:object-[70%_center] transform-gpu"
      />
      {/* Measured top, bottom-mobile, & left readability scrims */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/75 md:to-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
    </div>
  );
}
