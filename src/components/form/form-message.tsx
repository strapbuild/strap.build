import type { ReactNode } from 'react';

export interface FormMessageProps {
  children: ReactNode;
}

/** Failure message above the send button; placed `mb-5` above it and announced through `role="alert"`. */
export function FormMessage({ children }: FormMessageProps) {
  return (
    <p role="alert" className="mb-5 rounded-sm border-1.5 border-error bg-ground px-4 py-3 text-small text-ink">
      {children}
    </p>
  );
}
