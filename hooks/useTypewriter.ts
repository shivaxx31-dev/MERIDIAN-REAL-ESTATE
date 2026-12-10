'use client';

import { useEffect, useState } from 'react';

interface UseTypewriterResult {
  displayed: string;
  done: boolean;
}

export function useTypewriter(
  text: string,
  speed: number = 38,
  startDelay: number = 600,
  enabled: boolean = true
): UseTypewriterResult {
  const [progress, setProgress] = useState<{ source: string; count: number }>({
    source: text,
    count: 0,
  });

  useEffect(() => {
    if (!enabled) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setProgress((prev) => {
          const current = prev.source === text ? prev.count : 0;
          const next = Math.min(current + 1, text.length);
          if (next >= text.length && intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
          }
          return { source: text, count: next };
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId !== null) {
        clearInterval(intervalId);
      }
    };
  }, [text, speed, startDelay, enabled]);

  const count = progress.source === text ? progress.count : 0;

  return {
    displayed: text.slice(0, count),
    done: enabled && count >= text.length,
  };
}
