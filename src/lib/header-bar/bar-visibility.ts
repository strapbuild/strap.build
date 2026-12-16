/** Media query that is true from the `md` breakpoint, where the bar sits at the top edge. */
export const DESKTOP_MEDIA_QUERY = '(min-width: 721px)';

/** Share of the inquiry form section in view from which the bar steps aside. */
export const INQUIRY_FORM_HIDE_RATIO = 0.15;

export type BarVisibilityInput = {
  isDesktop: boolean;
  /**
   * `true` once the opening button has scrolled above the top edge of the screen, `false` while it is in view
   * or further down, `null` when the button is not on the page.
   */
  openingButtonAboveTopEdge: boolean | null;
  /** Share of the inquiry form section that is in view, from 0 to 1; 0 when the section is not on the page. */
  inquiryFormRatio: number;
};

/**
 * Whether the bar is shown. The inquiry form always wins; below that, the desktop bar is always shown and the
 * phone bar waits for the opening button to leave the top of the screen. A phone page without an opening button
 * keeps the bar shown, so the action stays reachable.
 */
export function isBarShown({ isDesktop, openingButtonAboveTopEdge, inquiryFormRatio }: BarVisibilityInput): boolean {
  if (inquiryFormRatio >= INQUIRY_FORM_HIDE_RATIO) {
    return false;
  }
  if (isDesktop) {
    return true;
  }
  return openingButtonAboveTopEdge !== false;
}

export type ObservedTarget = {
  isIntersecting: boolean;
  boundingClientRect: { top: number };
};

/** An element that is out of view with its top above the screen has scrolled past the top edge. */
export function hasScrolledAboveTopEdge(target: ObservedTarget): boolean {
  return !target.isIntersecting && target.boundingClientRect.top < 0;
}
