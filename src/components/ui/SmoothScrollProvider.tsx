"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";

interface ScrollMetrics {
  progress: number;
  velocity: number;
}

const ScrollMetricsContext = createContext<React.RefObject<ScrollMetrics> | null>(null);

export function useScrollMetricsRef(): React.RefObject<ScrollMetrics> | null {
  return useContext(ScrollMetricsContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const metricsRef = useRef<ScrollMetrics>({ progress: 0, velocity: 0 });

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Touch screens (incl. Instagram / Facebook in-app browsers) scroll best natively.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion || coarse) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on("scroll", ({ progress, velocity }: { progress: number; velocity: number }) => {
      metricsRef.current.progress = Number.isFinite(progress) ? progress : 0;
      metricsRef.current.velocity = Number.isFinite(velocity) ? velocity : 0;
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollMetricsContext.Provider value={metricsRef}>
        {children}
      </ScrollMetricsContext.Provider>
    </MotionConfig>
  );
}
