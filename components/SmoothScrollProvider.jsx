"use client";
import { useEffect } from 'react';

export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Respect reduced motion
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let rafId;
    let lenis;

    const init = async () => {
      const { default: Lenis } = await import('lenis');
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1.0, gestureOrientation: 'vertical' });
      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    if ('requestIdleCallback' in window) {
      // @ts-ignore
      const idleId = window.requestIdleCallback(() => { init(); });
      return () => {
        // @ts-ignore
        window.cancelIdleCallback && window.cancelIdleCallback(idleId);
        if (rafId) cancelAnimationFrame(rafId);
      };
    } else {
      const t = setTimeout(init, 0);
      return () => { clearTimeout(t); if (rafId) cancelAnimationFrame(rafId); };
    }
  }, []);

  return children;
}
