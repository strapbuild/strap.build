import type { ReactNode } from 'react';
import { FieldError } from './field-error';
import { FieldHelp } from './field-help';
import { FieldLabel } from './field-label';

/** Props FormField hands to its control; spread them onto TextInput, TextArea or Select. */
export interface FormFieldControlProps {
  id: string;
  'aria-describedby': string | undefined;
  'aria-invalid': true | undefined;
  'aria-required': true | undefined;
}

export interface FormFieldProps {
  /** Id of the control; the label, help, counter and error ids derive from it. */
  id: string;
  label: ReactNode;
  /** Help lines under the control, in order. */
  help?: readonly ReactNode[];
  /** Counter line under the help lines; while given, it joins `aria-describedby`. */
  counter?: ReactNode;
  /** Error text; while given, the field is in error. */
  error?: ReactNode;
  required?: boolean;
  renderControl: (control: FormFieldControlProps) => ReactNode;
  /** Content under the help and counter lines, above the error (for example a PlatformNotice). */
  children?: ReactNode;
}

interface FormFieldIds {
  help: (index: number) => string;
  counter: string;
  error: string;
}

function formFieldIds(id: string): FormFieldIds {
  return {
    help: (index: number): string => `${id}-help-${index + 1}`,
    counter: `${id}-counter`,
    error: `${id}-error`,
  };
}

function hasContent(node: ReactNode): boolean {
  return node !== undefined && node !== null && node !== false && node !== '';
}

/** One form field: label, control, help, counter and error, with their ids wired to the control. */
export function FormField({ id, label, help = [], counter, error, required = false, renderControl, children }: FormFieldProps) {
  const ids: FormFieldIds = formFieldIds(id);
  const showCounter: boolean = hasContent(counter);
  const inError: boolean = hasContent(error);
  const describedByIds: string[] = [
    ...help.map((_line: ReactNode, index: number): string => ids.help(index)),
    ...(showCounter ? [ids.counter] : []),
    ...(inError ? [ids.error] : []),
  ];

  return (
    <div className="mb-7">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {renderControl({
        id,
        'aria-describedby': describedByIds.length > 0 ? describedByIds.join(' ') : undefined,
        'aria-invalid': inError ? true : undefined,
        'aria-required': required ? true : undefined,
      })}
      {help.map((line: ReactNode, index: number): ReactNode => (
        <FieldHelp key={ids.help(index)} id={ids.help(index)} continued={index > 0}>
          {line}
        </FieldHelp>
      ))}
      {showCounter ? (
        <p id={ids.counter} className="mt-2 text-small text-muted tabular-nums" aria-live="polite">
          {counter}
        </p>
      ) : null}
      {children}
      {inError ? <FieldError id={ids.error}>{error}</FieldError> : null}
    </div>
  );
}
