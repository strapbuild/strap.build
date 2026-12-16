import { classNames } from './class-names';

export type CareerRow = {
  /** Period, such as a year range. */
  years: string;
  role: string;
};

export type CareerTableProps = {
  /** Rows in display order, newest first. */
  rows: readonly CareerRow[];
  className?: string;
};

/** An ordered list of periods and roles, read as a two-column table. */
export function CareerTable({ rows, className }: CareerTableProps) {
  return (
    <ol className={classNames('border-t border-ink', className)}>
      {rows.map((row) => (
        <li
          key={`${row.years} ${row.role}`}
          className="grid grid-cols-career-phone gap-x-3 border-b border-rule py-4 text-body-phone text-ink md:grid-cols-career md:gap-x-4 md:text-body"
        >
          <span className="font-medium tabular-nums text-muted">{row.years}</span>
          <span>{row.role}</span>
        </li>
      ))}
    </ol>
  );
}
