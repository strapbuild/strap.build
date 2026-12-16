import type { ReactNode } from 'react';
import { classNames } from './class-names';

export type SectionHeadingProps = {
  children: ReactNode;
  /** `minor` is the smaller heading size. */
  variant?: 'default' | 'minor';
  /** Id the section points to with `aria-labelledby`. */
  id?: string;
  /** `-1` lets script move focus to the heading. */
  tabIndex?: -1;
  className?: string;
};

const headingType = {
  default: 'text-heading-phone md:text-heading',
  minor: 'text-heading-minor-phone md:text-heading-minor',
} as const;

/** The h2 of a page section. */
export function SectionHeading({ children, variant = 'default', id, tabIndex, className }: SectionHeadingProps) {
  return (
    <h2 id={id} tabIndex={tabIndex} className={classNames('max-w-heading', headingType[variant], className)}>
      {children}
    </h2>
  );
}
