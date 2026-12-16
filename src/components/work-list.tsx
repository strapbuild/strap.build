import type { ReactNode } from 'react';
import { classNames } from './class-names';

/** One kind of work taken on: a title and one line naming what the client gets. */
export type WorkListItemText = {
  title: string;
  line: string;
};

/** One item of the list: its text and, when there is one, its drawn example screen. */
export type WorkListEntry = WorkListItemText & {
  drawing?: ReactNode;
};

export type WorkListProps = {
  /** Id of the heading that names the list. */
  labelledBy: string;
  entries: readonly WorkListEntry[];
  className?: string;
};

/** Kinds of work as ruled text with a drawing each: one column, two across from `md` with rules running across both. */
export function WorkList({ labelledBy, entries, className }: WorkListProps) {
  return (
    <ul aria-labelledby={labelledBy} className={classNames('grid grid-cols-1 border-t border-rule-strong md:grid-cols-2', className)}>
      {entries.map(({ drawing, ...item }) => (
        <WorkListItem key={item.title} item={item} drawing={drawing} />
      ))}
    </ul>
  );
}

export type WorkListItemProps = {
  item: WorkListItemText;
  /** Drawn example screen, placed in a fixed-height slot under the text. */
  drawing?: ReactNode;
};

/**
 * One kind of work: title, one line, then the drawing slot. The text grows to fill the item, so in a row of two
 * (items share the row height) both slots start on one line.
 */
export function WorkListItem({ item, drawing }: WorkListItemProps) {
  return (
    <li className="flex min-w-0 flex-col border-b border-rule-strong py-9 md:py-12 md:odd:pr-7 md:even:pl-7">
      <div className="flex-1">
        <p className="text-label text-ink">{item.title}</p>
        <p className="mt-1 text-pretty text-body-phone text-ink-soft md:text-body">{item.line}</p>
      </div>
      {drawing === undefined ? null : <div className="mt-6 h-75 overflow-hidden">{drawing}</div>}
    </li>
  );
}
