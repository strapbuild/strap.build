import type { DrawnNavigationItem } from './drawn-navigation-item';

export type DrawnTopNavigationProps = {
  items: readonly DrawnNavigationItem[];
  className?: string;
};

/** The row of navigation under the title strip of a drawn window in its phone layout; the current item is underlined. */
export function DrawnTopNavigation({ items, className = '' }: DrawnTopNavigationProps) {
  return (
    <ul className={`flex gap-5 border-b border-rule-soft px-4 text-drawn-sm ${className}`.trim()}>
      {items
        .filter((item) => !item.desktopOnly)
        .map((item) => (
          <li
            key={item.label}
            className={`-mb-px whitespace-nowrap border-b-2 py-2.5 ${
              item.current ? 'border-brand font-semibold text-brand' : 'border-transparent font-medium text-muted'
            }`}
          >
            {item.label}
          </li>
        ))}
    </ul>
  );
}
