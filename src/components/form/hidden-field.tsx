import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export type HiddenFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'className' | 'style' | 'type' | 'tabIndex' | 'autoComplete' | 'id' | 'name'
> & {
  id: string;
  name: string;
  label: ReactNode;
};

/** Spam-trap field: present in the form, out of sight, out of the tab order and ignored by autofill. */
export const HiddenField = forwardRef<HTMLInputElement, HiddenFieldProps>(function HiddenField({ id, name, label, ...inputProps }, ref) {
  return (
    <div className="sr-only" aria-hidden="true">
      <label htmlFor={id}>{label}</label>
      <input ref={ref} id={id} name={name} type="text" tabIndex={-1} autoComplete="off" {...inputProps} />
    </div>
  );
});
