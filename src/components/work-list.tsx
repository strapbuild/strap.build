import { classNames } from './class-names';

/** One kind of work taken on: a title and one line naming what the client gets. */
export type WorkListItemText = {
  title: string;
  line: string;
};

export type WorkListProps = {
  /** Id of the heading that names the list. */
  labelledBy: string;
  items: readonly WorkListItemText[];
  className?: string;
};

/** Kinds of work as plain ruled text: one column, two across from `md` with rules running across both. */
export function WorkList({ labelledBy, items, className }: WorkListProps) {
  return (
    <ul aria-labelledby={labelledBy} className={classNames('grid grid-cols-1 border-t border-rule-strong md:grid-cols-2', className)}>
      {items.map((item) => (
        <WorkListItem key={item.title} item={item} />
      ))}
    </ul>
  );
}

/** One kind of work: its title and one line, both text. */
export function WorkListItem({ item }: { item: WorkListItemText }) {
  return (
    <li className="min-w-0 border-b border-rule-strong py-5 md:py-6 md:pr-10">
      <p className="text-label text-ink">{item.title}</p>
      <p className="mt-1 text-pretty text-body-phone text-ink-soft md:text-body">{item.line}</p>
    </li>
  );
}
