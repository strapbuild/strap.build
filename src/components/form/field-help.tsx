import type { ReactNode } from 'react';

export interface FieldHelpProps {
  id: string;
  /** True for the second and later help lines under one control. */
  continued?: boolean;
  children: ReactNode;
}

export function FieldHelp({ id, continued = false, children }: FieldHelpProps) {
  return (
    <p id={id} className={`text-small text-muted ${continued ? 'mt-0.5' : 'mt-2'}`}>
      {children}
    </p>
  );
}
