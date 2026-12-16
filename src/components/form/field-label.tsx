import type { ReactNode } from 'react';

export interface FieldLabelProps {
  htmlFor: string;
  children: ReactNode;
}

export function FieldLabel({ htmlFor, children }: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor} className="mb-2.5 block text-label text-ink">
      {children}
    </label>
  );
}
