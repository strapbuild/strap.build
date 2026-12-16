import type { ReactNode } from 'react';
import { DrawnIcon } from './drawn-icon';
import { type DrawnPhoneTab, DrawnPhoneTabBar } from './drawn-phone-tab-bar';
import { ExampleLabel } from './example-label';

export type DrawnPhoneSize = 'full' | 'small';
export type DrawnPhoneCamera = 'island' | 'dot';

export type DrawnPhoneProps = {
  /** `full` 300x620 with a 9 px bezel; `small` 240x400 with a 6 px bezel. */
  size: DrawnPhoneSize;
  /** `island`: an 84x24 camera island; `dot`: a 12 px camera dot. */
  camera?: DrawnPhoneCamera;
  /** Tab bar at the bottom of the screen; left out when absent. */
  tabs?: readonly DrawnPhoneTab[];
  /** Shows the example label in the status row; turn it off when the drawing around the phone already shows it. */
  exampleLabel?: boolean;
  /** Placement and shadow classes for the phone body. */
  className?: string;
  /** The screen between the status row and the tab bar. */
  children: ReactNode;
};

const sizeClasses: Record<DrawnPhoneSize, string> = {
  full: 'h-155 w-75 border-9',
  small: 'h-100 w-60 border-6',
};

const cameraClasses: Record<DrawnPhoneCamera, string> = {
  island: 'top-2 h-6 w-21',
  dot: 'top-3 h-3 w-3',
};

/** A drawn phone: bezel, camera, status row with the example label at the left and drawn signal and battery, screen, optional tab bar. */
export function DrawnPhone({ size, camera = 'island', tabs, exampleLabel = true, className = '', children }: DrawnPhoneProps) {
  return (
    <div
      className={`relative flex shrink-0 flex-col overflow-hidden rounded-phone border-panel bg-ground text-drawn-base text-ink ${sizeClasses[size]} ${className}`.trim()}
    >
      <span className={`absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-panel ${cameraClasses[camera]}`} />
      <div
        className={`flex h-10.5 shrink-0 items-center pt-1 ${exampleLabel ? 'justify-between' : 'justify-end'} ${size === 'full' ? 'px-5' : 'px-4'}`}
      >
        {exampleLabel ? <ExampleLabel /> : null}
        <span className="flex items-center gap-1 text-ink">
          <DrawnIcon name="signal" className="h-4 w-4" />
          <DrawnIcon name="battery" className="h-4 w-4" />
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
      {tabs ? <DrawnPhoneTabBar tabs={tabs} /> : null}
    </div>
  );
}
