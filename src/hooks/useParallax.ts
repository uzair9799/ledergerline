import { useEffect, type RefObject } from 'react';
import {
  computeDocumentScrollProgress,
  computeElementProgress,
  computeHeroOffset,
  computeParallaxOffset,
  formatParallaxTransform,
} from '../utils/parallax';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Updates a top hairline scroll-progress bar directly via scaleX transform (zero React re-renders).
 */
export function useScrollProgressBar(barRef: RefObject<HTMLDivElement | null>): void {
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const progress = computeDocumentScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [barRef]);
}

/**
 * Drives the multi-plane hero background and subtle foreground lift on scroll.
 */
export function useHeroParallax(
  bgRef: RefObject<HTMLDivElement | null>,
  gridRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLDivElement | null>
): void {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      if (bgRef.current) {
        const bgShift = computeHeroOffset(y, 0.32, 260);
        const scale = 1.06 + Math.min(0.08, y * 0.00008);
        bgRef.current.style.transform = formatParallaxTransform(0, bgShift, scale);
      }
      if (gridRef.current) {
        const gridShift = computeHeroOffset(y, 0.16, 140);
        gridRef.current.style.transform = formatParallaxTransform(0, gridShift);
      }
      if (contentRef.current) {
        const fgShift = computeHeroOffset(y, -0.09, 80);
        const fade = Math.max(0.25, 1 - y / 950);
        contentRef.current.style.transform = formatParallaxTransform(0, fgShift);
        contentRef.current.style.opacity = fade.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [bgRef, gridRef, contentRef]);
}

/**
 * Applies smooth scroll-linked vertical parallax to any element relative to its container.
 * Uses only GPU-composited translate3d transforms.
 */
export function useElementParallax(
  targetRef: RefObject<HTMLElement | null>,
  rangePx = 42,
  scale = 1
): void {
  useEffect(() => {
    const el = targetRef.current;
    if (!el || prefersReducedMotion()) return;

    const anchor = el.parentElement ?? el;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = anchor.getBoundingClientRect();
      const progress = computeElementProgress(rect.top, rect.height, window.innerHeight);
      const offsetY = computeParallaxOffset(progress, rangePx);
      el.style.transform = formatParallaxTransform(0, offsetY, scale);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetRef, rangePx, scale]);
}
