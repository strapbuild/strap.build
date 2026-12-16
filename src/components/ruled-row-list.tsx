import type { ReactNode } from 'react';
import { classNames } from './class-names';

export type RuledRowListProps = {
  children: ReactNode;
  /** Extra classes, such as a closing bottom rule (`border-b border-rule-strong`). */
  className?: string;
};

/** A list of rows divided by rules, set at the heading-to-first-row gap. */
export function RuledRowList({ children, className }: RuledRowListProps) {
  return <ul className={classNames('mt-11 md:mt-18', className)}>{children}</ul>;
}

const rowClasses = 'border-t border-rule-strong py-11 md:py-14';

export type RuledRowTextMediaProps = {
  variant: 'text-media';
  /** The text cell: the row heading and its text. */
  children: ReactNode;
  /** The media cell beside the text from `lg`, under it below. */
  media: ReactNode;
};

export type RuledRowPairProps = {
  variant: 'pair';
  /** Exactly two cells of equal width from `lg`, stacked below. */
  children: [ReactNode, ReactNode];
};

export type RuledRowStackProps = {
  variant: 'stack';
  children: ReactNode;
};

export type RuledRowProps = RuledRowTextMediaProps | RuledRowPairProps | RuledRowStackProps;

/** One row of a `RuledRowList`, with its top rule and row padding. */
export function RuledRow(props: RuledRowProps) {
  if (props.variant === 'text-media') {
    return (
      <li className={classNames(rowClasses, 'grid grid-cols-1 gap-9 lg:grid-cols-row-4-8 lg:gap-x-14')}>
        <div className="min-w-0">{props.children}</div>
        <div className="min-w-0">{props.media}</div>
      </li>
    );
  }
  if (props.variant === 'pair') {
    const [first, second] = props.children;
    return (
      <li className={classNames(rowClasses, 'grid grid-cols-1 gap-9 lg:grid-cols-2 lg:gap-x-14')}>
        <div className="min-w-0">{first}</div>
        <div className="min-w-0">{second}</div>
      </li>
    );
  }
  return <li className={rowClasses}>{props.children}</li>;
}
