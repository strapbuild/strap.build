import { describe, expect, it } from 'vitest';
import config from '../tailwind.config';
import { DESKTOP_MEDIA_QUERY, INQUIRY_FORM_HIDE_RATIO, hasScrolledAboveTopEdge, isBarShown } from '../src/lib/header-bar/bar-visibility';

describe('header bar visibility', () => {
  it('keeps the desktop media query on the md breakpoint of the theme', () => {
    const screens = config.theme?.screens as Record<string, string>;
    expect(DESKTOP_MEDIA_QUERY).toBe(`(min-width: ${screens.md})`);
  });

  it('shows the desktop bar from the first screen, whatever the opening button does', () => {
    expect(isBarShown({ isDesktop: true, openingButtonAboveTopEdge: false, inquiryFormRatio: 0 })).toBe(true);
    expect(isBarShown({ isDesktop: true, openingButtonAboveTopEdge: true, inquiryFormRatio: 0 })).toBe(true);
    expect(isBarShown({ isDesktop: true, openingButtonAboveTopEdge: null, inquiryFormRatio: 0 })).toBe(true);
  });

  it('hides the phone bar while the opening button is in view or further down', () => {
    expect(isBarShown({ isDesktop: false, openingButtonAboveTopEdge: false, inquiryFormRatio: 0 })).toBe(false);
  });

  it('shows the phone bar once the opening button has scrolled above the top edge', () => {
    expect(isBarShown({ isDesktop: false, openingButtonAboveTopEdge: true, inquiryFormRatio: 0 })).toBe(true);
  });

  it('keeps the phone bar shown when the page has no opening button', () => {
    expect(isBarShown({ isDesktop: false, openingButtonAboveTopEdge: null, inquiryFormRatio: 0 })).toBe(true);
  });

  it('hides the bar at every width once the inquiry form is 15% in view', () => {
    expect(INQUIRY_FORM_HIDE_RATIO).toBe(0.15);
    expect(isBarShown({ isDesktop: true, openingButtonAboveTopEdge: true, inquiryFormRatio: 0.15 })).toBe(false);
    expect(isBarShown({ isDesktop: false, openingButtonAboveTopEdge: true, inquiryFormRatio: 1 })).toBe(false);
  });

  it('keeps the bar when the inquiry form is just under 15% in view', () => {
    expect(isBarShown({ isDesktop: true, openingButtonAboveTopEdge: true, inquiryFormRatio: 0.149 })).toBe(true);
    expect(isBarShown({ isDesktop: false, openingButtonAboveTopEdge: true, inquiryFormRatio: 0.149 })).toBe(true);
  });

  it('treats an out-of-view element with its top above the screen as scrolled past', () => {
    expect(hasScrolledAboveTopEdge({ isIntersecting: false, boundingClientRect: { top: -80 } })).toBe(true);
  });

  it('does not treat an element in view or below the screen as scrolled past', () => {
    expect(hasScrolledAboveTopEdge({ isIntersecting: true, boundingClientRect: { top: -10 } })).toBe(false);
    expect(hasScrolledAboveTopEdge({ isIntersecting: false, boundingClientRect: { top: 900 } })).toBe(false);
  });
});
