import type { ReactNode } from 'react';
import type { DrawnNavigationItem } from './drawn-navigation-item';
import { DrawnSideNavigation } from './drawn-side-navigation';
import { DrawnTopNavigation } from './drawn-top-navigation';
import { ExampleLabel } from './example-label';

/** `responsive`: phone layout below `md`, desktop layout from `md`. `phone`: phone layout at every width. */
export type DrawnWindowLayout = 'responsive' | 'phone';

export type DrawnWindowProps = {
  /** Text of the title strip. */
  title: string;
  layout?: DrawnWindowLayout;
  /** Side navigation in the desktop layout, top navigation in the phone layout. */
  navigation?: readonly DrawnNavigationItem[];
  /** Size, placement and shadow classes for the window frame. */
  className?: string;
  /** The body, beside or under the navigation. */
  children: ReactNode;
};

/** A drawn application window: title strip with the example label at the right, then the body. No dots, no address bar. */
export function DrawnWindow({ title, layout = 'responsive', navigation, className = '', children }: DrawnWindowProps) {
  const responsive = layout === 'responsive';
  return (
    <div className={`overflow-hidden rounded-md border border-rule-strong bg-ground text-drawn-base text-ink ${className}`.trim()}>
      <div className="flex h-9.5 items-center gap-3 border-b border-rule bg-drawn-tint px-4 text-drawn-xs font-semibold text-muted">
        <span className="min-w-0">{title}</span>
        <ExampleLabel className="ml-auto" />
      </div>
      <div className={responsive ? 'flex flex-col md:flex-row' : 'flex flex-col'}>
        {navigation && responsive ? <DrawnSideNavigation items={navigation} className="hidden md:flex" /> : null}
        {navigation ? <DrawnTopNavigation items={navigation} className={responsive ? 'md:hidden' : ''} /> : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
