import type { ReactNode } from 'react';

export type PromiseListProps = {
  /** `PromiseRow` items. */
  children: ReactNode;
};

/** The numbered list of promises; closes with a bottom rule. */
export function PromiseList({ children }: PromiseListProps) {
  return <ol className="mt-11 border-b border-rule-strong md:mt-18">{children}</ol>;
}

export type PromiseRowProps = {
  /** Position in the list, shown before the statement. */
  number: number;
  /** The promise, one sentence; rendered as the row's h3. */
  title: string;
  /** Supporting text under the statement. */
  text: ReactNode;
  /** The drawing cell: beside the text from `lg`, under it below. */
  children: ReactNode;
};

/** One promise: number, h3 statement and supporting text, then its drawing. */
export function PromiseRow({ number, title, text, children }: PromiseRowProps) {
  return (
    <li className="grid grid-cols-1 gap-9 border-t border-rule-strong py-11 md:py-14 lg:grid-cols-row-4-7 lg:gap-x-16">
      <div className="flex min-w-0">
        <span className="w-9 shrink-0 text-title-phone font-medium tabular-nums text-muted md:text-title md:font-medium">{number}</span>
        <div className="min-w-0 max-w-measure">
          <h3 className="text-title-phone text-ink md:text-title">{title}</h3>
          <p className="mt-3 text-body-phone text-ink-soft md:text-body">{text}</p>
        </div>
      </div>
      <div className="w-full min-w-0">{children}</div>
    </li>
  );
}
