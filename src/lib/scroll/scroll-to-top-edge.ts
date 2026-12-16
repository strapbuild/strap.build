/** Media query that is true when the visitor asked the system for reduced motion. */
export const REDUCED_MOTION_MEDIA_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Options that bring an element to the top edge, below the page's scroll padding: a smooth move, or an
 * instant one under reduced motion. The page itself scrolls instantly, so the browser's own scroll
 * restoration is never animated; only these deliberate moves are.
 */
export function topEdgeScrollOptions(prefersReducedMotion: boolean): ScrollIntoViewOptions {
  return { block: 'start', behavior: prefersReducedMotion ? 'auto' : 'smooth' };
}

/** Scrolls `element` to the top edge below the scroll padding, smoothly unless reduced motion is asked for. */
export function scrollToTopEdge(element: Element): void {
  element.scrollIntoView(topEdgeScrollOptions(window.matchMedia(REDUCED_MOTION_MEDIA_QUERY).matches));
}
