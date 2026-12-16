import type { ReactNode } from 'react';
import { classNames } from './class-names';

export type SectionVariant = 'ground' | 'ground-pale' | 'brand';

/** Vertical padding of each page block, phone first, desktop from `md`. */
const sectionSpacing = {
  opening: 'pt-7 pb-16 md:pt-30',
  founder: 'pt-18 pb-24 md:pt-28 md:pb-38',
  'way-of-working': 'py-24 md:py-36',
  'quote-and-care': 'py-24 md:py-36',
  fields: 'pt-24 md:pt-36',
  'blue-band': 'py-18 md:py-24',
  'work-list': 'pt-18 pb-20 md:pt-24 md:pb-28',
  clients: 'py-22 md:py-32',
  'inquiry-form': 'py-24 md:py-36',
  footer: 'pt-16 pb-30 md:pt-22',
  'privacy-policy': 'pt-7 pb-30 md:pt-14',
  'not-found': 'pt-18 pb-30 md:pt-30',
} as const;

export type SectionSpacing = keyof typeof sectionSpacing;

const sectionGround: Record<SectionVariant, string> = {
  ground: 'bg-ground',
  'ground-pale': 'bg-ground-pale',
  brand: 'bg-brand text-on-brand',
};

export type SectionProps = {
  variant: SectionVariant;
  spacing: SectionSpacing;
  children: ReactNode;
  id?: string;
  /** Id of the heading that labels this block. */
  labelledBy?: string;
  /** Element to render; `section` unless the block is a footer or an unlabelled band. */
  as?: 'section' | 'footer' | 'div';
  className?: string;
};

/** A full-width page block: its ground colour and its vertical padding. */
export function Section({ variant, spacing, children, id, labelledBy, as: Element = 'section', className }: SectionProps) {
  return (
    <Element id={id} aria-labelledby={labelledBy} className={classNames(sectionGround[variant], sectionSpacing[spacing], className)}>
      {children}
    </Element>
  );
}
