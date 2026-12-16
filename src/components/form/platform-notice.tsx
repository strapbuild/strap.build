import type { ReactNode } from 'react';

export interface PlatformNoticeProps {
  children: ReactNode;
}

/** Notice under the origin select; placed `mt-3` below it. */
export function PlatformNotice({ children }: PlatformNoticeProps) {
  return (
    <p className="mt-3 rounded-sm bg-brand-50 px-4 py-3 text-small text-brand-dark" aria-live="polite">
      {children}
    </p>
  );
}
