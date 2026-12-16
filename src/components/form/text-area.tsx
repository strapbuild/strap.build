import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { fieldControlClassName } from './field-control-class-name';

export type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className' | 'style'>;

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(textAreaProps, ref) {
  return <textarea ref={ref} {...textAreaProps} className={fieldControlClassName(textAreaProps['aria-invalid'], 'min-h-42 resize-y')} />;
});
