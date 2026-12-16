export const drawnIconNames = [
  'home',
  'calendar',
  'bell',
  'user',
  'dashboard',
  'bag',
  'users',
  'box',
  'search',
  'check',
  'comment',
  'folder',
  'document',
  'signal',
  'battery',
] as const;

export type DrawnIconName = (typeof drawnIconNames)[number];

export const drawnIconId = (name: DrawnIconName): string => `drawn-icon-${name}`;
