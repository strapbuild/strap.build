import { forwardRef, type SelectHTMLAttributes } from 'react';
import { fieldControlClassName } from './field-control-class-name';

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className' | 'style' | 'multiple' | 'size'>;

/** Native single-choice select without the native arrow; options arrive as `option` children. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(selectProps, ref) {
  return (
    <div className="relative">
      <select ref={ref} {...selectProps} className={fieldControlClassName(selectProps['aria-invalid'], 'appearance-none pr-12')} />
      <svg
        className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
});
