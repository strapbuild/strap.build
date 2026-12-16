import type { ReactNode } from 'react';

export type DrawnFrameProps = {
  /** Read out in place of the drawing; says it is an example screen and what it shows. */
  label: string;
  /** Placement and size classes for the drawing as a whole. */
  className?: string;
  children: ReactNode;
};

/** Wraps one drawn screen as a single picture: assistive technology reads the label and skips everything inside. */
export function DrawnFrame({ label, className, children }: DrawnFrameProps) {
  return (
    <div role="img" aria-label={label} className={className}>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}
