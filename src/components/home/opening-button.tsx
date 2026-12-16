'use client';

import type { MouseEvent } from 'react';
import { PrimaryButton } from '@/components/primary-button';

export type OpeningButtonProps = {
  label: string;
  /** Id of the section to move to; its h2 receives focus on arrival. */
  targetId: string;
  className?: string;
};

const opensElsewhere = (event: MouseEvent<HTMLAnchorElement>): boolean =>
  event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

/**
 * Scrolls to the target section and focuses its heading, so no form field is focused
 * and a phone keyboard stays closed. Without scripts it stays a plain anchor.
 */
export function OpeningButton({ label, targetId, className }: OpeningButtonProps) {
  const moveToTarget = (event: MouseEvent<HTMLAnchorElement>): void => {
    const section = document.getElementById(targetId);
    const heading = section?.querySelector<HTMLElement>('h2');
    if (opensElsewhere(event) || !section || !heading) {
      return;
    }
    event.preventDefault();
    section.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
  };

  return (
    <PrimaryButton href={`#${targetId}`} variant="opening" className={className} onClick={moveToTarget}>
      {label}
    </PrimaryButton>
  );
}
