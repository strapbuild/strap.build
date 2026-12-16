import { forwardRef, type InputHTMLAttributes } from 'react';
import { fieldControlClassName } from './field-control-class-name';

export type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'type'> & {
  type?: 'text' | 'email' | 'tel';
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput({ type = 'text', ...inputProps }, ref) {
  return <input ref={ref} type={type} {...inputProps} className={fieldControlClassName(inputProps['aria-invalid'], '')} />;
});
