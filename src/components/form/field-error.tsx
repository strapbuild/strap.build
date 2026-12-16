import type { ReactNode } from 'react';

export interface FieldErrorProps {
  id: string;
  children: ReactNode;
}

/** Rendered only while its field is in error; the control points at `id` through `aria-describedby`. */
export function FieldError({ id, children }: FieldErrorProps) {
  return (
    <p id={id} className="mt-2 text-small font-medium text-error">
      {children}
    </p>
  );
}
