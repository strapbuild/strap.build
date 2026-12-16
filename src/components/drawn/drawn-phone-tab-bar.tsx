import { DrawnIcon } from './drawn-icon';
import type { DrawnIconName } from './drawn-icon-names';

export type DrawnPhoneTab = {
  label: string;
  icon: DrawnIconName;
  current?: boolean;
};

export type DrawnPhoneTabBarProps = {
  tabs: readonly DrawnPhoneTab[];
};

/** The bottom tab bar of a drawn phone screen: icon over label, the current tab in brand. */
export function DrawnPhoneTabBar({ tabs }: DrawnPhoneTabBarProps) {
  return (
    <ul className="grid h-17 shrink-0 auto-cols-fr grid-flow-col border-t border-rule-soft bg-ground px-1.5 pb-3.5 pt-2">
      {tabs.map((tab) => (
        <li
          key={tab.label}
          className={`flex flex-col items-center gap-1 whitespace-nowrap text-drawn-xs font-medium ${tab.current ? 'text-brand' : 'text-muted'}`}
        >
          <DrawnIcon name={tab.icon} className="h-5 w-5" />
          {tab.label}
        </li>
      ))}
    </ul>
  );
}
