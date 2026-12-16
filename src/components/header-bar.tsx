'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { headerBarContent } from '@/content/header-bar';
import { DESKTOP_MEDIA_QUERY, INQUIRY_FORM_HIDE_RATIO, hasScrolledAboveTopEdge, isBarShown } from '@/lib/header-bar/bar-visibility';
import { scrollToTopEdge } from '@/lib/scroll/scroll-to-top-edge';
import { PageContainer } from './page-container';
import { PrimaryButton } from './primary-button';
import { StrapbuildLogo } from './strapbuild-logo';

const INQUIRY_FORM_ID = 'inquiry-form';
const OPENING_BUTTON_SELECTOR = `#opening a[href="#${INQUIRY_FORM_ID}"]`;

/** `before-script` is what the static page ships: shown from `md`, hidden below it. */
type BarPhase = 'before-script' | 'shown' | 'hidden';

const phaseClasses: Record<BarPhase, string> = {
  'before-script': 'invisible translate-y-full opacity-0 md:visible md:translate-y-0 md:opacity-100',
  shown: 'visible translate-y-0 opacity-100',
  hidden: 'invisible translate-y-full opacity-0 md:-translate-y-full',
};

const barClasses =
  'fixed inset-x-0 bottom-0 z-50 bg-ground transition-all duration-250 motion-reduce:transition-none ' +
  'before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-rule ' +
  'md:bottom-auto md:top-0 md:h-16 md:before:bottom-0 md:before:top-auto';

/** Follows where the opening button and the inquiry form are and reports whether the bar should be shown. */
function observeBarTargets(onShownChange: (shown: boolean) => void): () => void {
  const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  const openingButton = document.querySelector(OPENING_BUTTON_SELECTOR);
  const inquiryForm = document.getElementById(INQUIRY_FORM_ID);
  const observers: IntersectionObserver[] = [];

  let isDesktop = desktopQuery.matches;
  let openingButtonAboveTopEdge: boolean | null = openingButton ? false : null;
  let inquiryFormRatio = 0;
  let pendingFirstReports = 0;

  const report = (): void => {
    if (pendingFirstReports === 0) {
      onShownChange(isBarShown({ isDesktop, openingButtonAboveTopEdge, inquiryFormRatio }));
    }
  };
  const observe = (target: Element, threshold: number[], onEntry: (entry: IntersectionObserverEntry) => void): void => {
    pendingFirstReports += 1;
    let reported = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        if (latest) {
          onEntry(latest);
        }
        if (!reported) {
          reported = true;
          pendingFirstReports -= 1;
        }
        report();
      },
      { threshold },
    );
    observer.observe(target);
    observers.push(observer);
  };

  if (typeof IntersectionObserver !== 'undefined') {
    if (openingButton) {
      observe(openingButton, [0], (entry) => {
        openingButtonAboveTopEdge = hasScrolledAboveTopEdge(entry);
      });
    }
    if (inquiryForm) {
      observe(inquiryForm, [0, INQUIRY_FORM_HIDE_RATIO], (entry) => {
        inquiryFormRatio = entry.intersectionRatio;
      });
    }
  }
  const onDesktopChange = (event: MediaQueryListEvent): void => {
    isDesktop = event.matches;
    report();
  };
  desktopQuery.addEventListener('change', onDesktopChange);
  report();

  return () => {
    desktopQuery.removeEventListener('change', onDesktopChange);
    observers.forEach((observer) => observer.disconnect());
  };
}

/** Scrolls to the inquiry form and moves focus to its heading, leaving every field unfocused. */
function goToInquiryForm(event: MouseEvent<HTMLAnchorElement>): void {
  const isPlainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  const section = document.getElementById(INQUIRY_FORM_ID);
  if (!isPlainClick || !section) {
    return;
  }
  event.preventDefault();
  section.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
  scrollToTopEdge(section);
}

export function HeaderBar() {
  const barRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<BarPhase>('before-script');

  useEffect(() => observeBarTargets((shown) => setPhase(shown ? 'shown' : 'hidden')), []);

  // React 18 has no `inert` prop, so the attribute is set on the element itself.
  useEffect(() => {
    barRef.current?.toggleAttribute('inert', phase === 'hidden');
  }, [phase]);

  return (
    <header ref={barRef} aria-hidden={phase === 'hidden' ? 'true' : undefined} className={`${barClasses} ${phaseClasses[phase]}`}>
      <PageContainer className="flex h-17 items-center justify-between md:h-full">
        <div className="flex items-center gap-3">
          <StrapbuildLogo label={headerBarContent.companyName} className="h-7 w-21 text-brand md:h-8 md:w-24" />
          <span aria-hidden="true" className="hidden border-l border-rule pl-3 text-label text-ink md:block">
            {headerBarContent.companyName}
          </span>
        </div>
        <PrimaryButton href={`#${INQUIRY_FORM_ID}`} variant="bar" onClick={goToInquiryForm}>
          {headerBarContent.inquiryButtonLabel}
        </PrimaryButton>
      </PageContainer>
      <div aria-hidden="true" className="md:hidden" style={{ height: 'env(safe-area-inset-bottom)' }} />
    </header>
  );
}
