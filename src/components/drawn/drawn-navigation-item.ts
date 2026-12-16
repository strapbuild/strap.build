import type { DrawnIconName } from './drawn-icon-names';

export type DrawnNavigationItem = {
  label: string;
  /** Shown before the label in the side navigation only. */
  icon?: DrawnIconName;
  current?: boolean;
  /** Left out of the top navigation of the phone layout. */
  desktopOnly?: boolean;
};
