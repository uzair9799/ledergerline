/**
 * Pure parallax geometry and scroll-progress math.
 * Keeps all scroll effects compositor-only (transform / opacity) and deterministic.
 */

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes normalized document scroll progress from 0 to 1.
 */
export function computeDocumentScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = Math.max(0, scrollHeight - viewportHeight);
  if (maxScroll === 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

/**
 * Computes normalized viewport progress for a section/element.
 * Returns 0 when the element top meets the viewport bottom,
 * 0.5 when centered, and 1 when the element bottom leaves the viewport top.
 */
export function computeElementProgress(
  elementTop: number,
  elementHeight: number,
  viewportHeight: number
): number {
  const totalTravel = viewportHeight + Math.max(0, elementHeight);
  if (totalTravel <= 0) return 0;
  const raw = (viewportHeight - elementTop) / totalTravel;
  return clamp(raw, 0, 1);
}

/**
 * Converts a centered element progress (0..1) into a vertical pixel translation.
 * Range is symmetric around 0: [-rangePx, +rangePx].
 */
export function computeParallaxOffset(progress: number, rangePx: number): number {
  const clamped = clamp(progress, 0, 1);
  return (clamped - 0.5) * 2 * rangePx;
}

/**
 * Computes a gentle hero background parallax offset (moves slower than scroll).
 */
export function computeHeroOffset(scrollY: number, speed = 0.28, maxOffset = 220): number {
  const positiveScroll = Math.max(0, scrollY);
  return Math.min(maxOffset, positiveScroll * speed);
}

/**
 * Formats a transform3d CSS string for GPU-composited motion.
 */
export function formatParallaxTransform(xPx: number, yPx: number, scale = 1): string {
  const rx = Math.round(xPx * 100) / 100;
  const ry = Math.round(yPx * 100) / 100;
  const rs = Math.round(scale * 1000) / 1000;
  if (rs === 1) {
    return `translate3d(${rx}px, ${ry}px, 0)`;
  }
  return `translate3d(${rx}px, ${ry}px, 0) scale(${rs})`;
}
