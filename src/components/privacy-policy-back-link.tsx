'use client';

import type { MouseEvent } from 'react';
import { PrimaryButton } from './primary-button';

export type PrivacyPolicyBackLinkProps = {
  /** The label of the link. */
  children: string;
};

/** True when the page this tab came from is the home page of this site. */
function cameFromHomePage(): boolean {
  if (document.referrer === '') {
    return false;
  }
  const referrer = new URL(document.referrer);
  return referrer.origin === window.location.origin && referrer.pathname === '/';
}

function isPlainClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/** Goes back to where the visitor left the home page; opens the home page top when there is no such entry. */
export function PrivacyPolicyBackLink({ children }: PrivacyPolicyBackLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (event.defaultPrevented || !isPlainClick(event) || !cameFromHomePage() || window.history.length < 2) {
      return;
    }
    event.preventDefault();
    window.history.back();
  };

  return (
    <PrimaryButton href="/" onClick={handleClick}>
      {children}
    </PrimaryButton>
  );
}
