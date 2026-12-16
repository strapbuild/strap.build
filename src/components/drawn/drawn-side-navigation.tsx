import { DrawnIcon } from './drawn-icon';
import type { DrawnNavigationItem } from './drawn-navigation-item';

export type DrawnSideNavigationProps = {
  items: readonly DrawnNavigationItem[];
  className?: string;
};

/** The left column of a drawn window in its desktop layout; the caller sets its display (`flex`, or `hidden md:flex`). */
export function DrawnSideNavigation({ items, className = '' }: DrawnSideNavigationProps) {
  return (
    <ul className={`w-40 shrink-0 flex-col gap-1 border-r border-rule bg-drawn-tint px-2.5 py-4 ${className}`.trim()}>
      {items.map((item) => (
        <li
          key={item.label}
          className={`flex h-9 items-center gap-2 rounded-sm px-2.5 text-drawn-sm ${
            item.current ? 'bg-brand-50 font-semibold text-brand' : 'font-medium text-muted'
          }`}
        >
          {item.icon ? <DrawnIcon name={item.icon} className="h-4 w-4 shrink-0" /> : null}
          <span className="whitespace-nowrap">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
