import type { AriaAttributes } from 'react';

const baseClassName: string =
  'block w-full rounded-sm border-1.5 bg-ground px-4 py-3.5 text-field-value text-ink placeholder:text-field-placeholder focus:outline-none focus:ring focus:ring-brand/20 disabled:bg-ground-pale disabled:text-ink-soft disabled:placeholder:text-muted';

const defaultBorderClassName: string = 'border-field focus:border-brand';

const errorBorderClassName: string = 'border-error';

export function isAriaInvalid(ariaInvalid: AriaAttributes['aria-invalid']): boolean {
  return ariaInvalid === true || ariaInvalid === 'true';
}

/** Shared look of TextInput, TextArea and Select; the error border follows `aria-invalid`. */
export function fieldControlClassName(ariaInvalid: AriaAttributes['aria-invalid'], extraClassName: string): string {
  const borderClassName: string = isAriaInvalid(ariaInvalid) ? errorBorderClassName : defaultBorderClassName;
  return `${baseClassName} ${borderClassName} ${extraClassName}`.trim();
}
