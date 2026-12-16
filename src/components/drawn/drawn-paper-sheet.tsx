import type { ReactNode } from 'react';
import { classNames } from '@/components/class-names';
import { ExampleLabel } from './example-label';

/** `standalone`: alone in a cell, up to `max-w-xl` unless it fills the cell; `inset`: a sheet drawn inside another drawing. */
export type DrawnPaperSheetVariant = 'standalone' | 'inset';

export type DrawnPaperSheetProps = {
  title: string;
  /** Sub line under the title. */
  subtitle?: string;
  variant?: DrawnPaperSheetVariant;
  /** Standalone only: stretches the sheet over its whole grid cell instead of stopping at `max-w-xl`. */
  fillCell?: boolean;
  /** Shows the example label top right; turn it off when the drawing around the sheet already shows it. */
  exampleLabel?: boolean;
  /** Size and placement classes. */
  className?: string;
  /** The sheet body under the header rule. */
  children: ReactNode;
};

const variantClasses: Record<DrawnPaperSheetVariant, string> = {
  standalone: 'w-full px-4 pb-2 pt-5 md:px-6 md:pb-3 md:pt-6',
  inset: 'px-4 pb-4 pt-3.5',
};

const headerClasses: Record<DrawnPaperSheetVariant, string> = {
  standalone: 'pb-4',
  inset: 'pb-2.5',
};

/** A drawn paper document (list, quote, certificate): header with the example label top right, a 2 px ink rule, then the body. */
export function DrawnPaperSheet({
  title,
  subtitle,
  variant = 'standalone',
  fillCell = false,
  exampleLabel = true,
  className = '',
  children,
}: DrawnPaperSheetProps) {
  return (
    <div
      className={classNames(
        'rounded-sm border border-rule bg-ground text-drawn-base text-ink',
        variantClasses[variant],
        variant === 'standalone' && !fillCell && 'max-w-xl',
        className,
      )}
    >
      <div className={`flex items-start justify-between gap-3 border-b-2 border-ink ${headerClasses[variant]}`}>
        <div className="min-w-0">
          <p className="text-drawn-title">{title}</p>
          {subtitle ? <p className="mt-1 text-drawn-sm text-muted">{subtitle}</p> : null}
        </div>
        {exampleLabel ? <ExampleLabel className="mt-0.5" /> : null}
      </div>
      {children}
    </div>
  );
}
