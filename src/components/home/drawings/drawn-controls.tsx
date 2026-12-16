import { Fragment } from 'react';
import { classNames } from '@/components/class-names';

export type DrawnToggleProps = {
  on: boolean;
  className?: string;
};

/** A drawn on/off switch: knob right on `brand` when on, knob left on `drawn-off` when off. */
export function DrawnToggle({ on, className }: DrawnToggleProps) {
  return (
    <span
      className={classNames(
        'flex h-5 w-9 shrink-0 items-center rounded-full p-0.5',
        on ? 'justify-end bg-brand' : 'justify-start bg-drawn-off',
        className,
      )}
    >
      <span className="h-4 w-4 rounded-full bg-ground" />
    </span>
  );
}

export type DrawnStepState = 'done' | 'current' | 'upcoming';

export type DrawnStep = {
  /** Shown in the dot, for example `1`. */
  number: string;
  label: string;
  state: DrawnStepState;
};

export type DrawnStepListProps = {
  steps: readonly DrawnStep[];
  className?: string;
};

const stepDotClasses: Record<DrawnStepState, string> = {
  done: 'bg-brand-100 text-brand',
  current: 'bg-brand text-on-brand',
  upcoming: 'bg-drawn-fill text-muted',
};

const stepLabelClasses: Record<DrawnStepState, string> = {
  done: 'font-medium text-muted',
  current: 'font-semibold text-ink',
  upcoming: 'font-medium text-muted',
};

/** A row of numbered steps joined by short rules; done steps are quiet, the current step is filled `brand`. */
export function DrawnStepList({ steps, className }: DrawnStepListProps) {
  return (
    <ol className={classNames('flex flex-wrap items-center gap-2 text-drawn-sm', className)}>
      {steps.map((step, index) => (
        <Fragment key={step.label}>
          {index > 0 ? <li className="h-px w-5 shrink-0 bg-rule-strong" /> : null}
          <li className={classNames('flex items-center gap-1.5 whitespace-nowrap', stepLabelClasses[step.state])}>
            <span
              className={classNames(
                'flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full text-drawn-xs font-semibold tabular-nums',
                stepDotClasses[step.state],
              )}
            >
              {step.number}
            </span>
            {step.label}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

export type DrawnRadioProps = {
  selected: boolean;
  className?: string;
};

/** A drawn radio mark: `drawn-off` ring when empty, `brand` ring with a `brand` centre when selected. */
export function DrawnRadio({ selected, className }: DrawnRadioProps) {
  return (
    <span
      className={classNames(
        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-1.5 bg-ground',
        selected ? 'border-brand' : 'border-drawn-off',
        className,
      )}
    >
      {selected ? <span className="h-2.5 w-2.5 rounded-full bg-brand" /> : null}
    </span>
  );
}

export type DrawnButtonTone = 'filled' | 'outline';
export type DrawnButtonSize = 'base' | 'small';

export type DrawnButtonProps = {
  label: string;
  /** `filled`: `brand` fill, `on-brand` label; `outline`: `rule` border on `ground`, `ink` label. */
  tone?: DrawnButtonTone;
  /** `base`: 44 px tall, `drawn-base` label; `small`: 36 px tall, `drawn-sm` label. */
  size?: DrawnButtonSize;
  /** Width and placement, for example `w-full`. */
  className?: string;
};

const buttonToneClasses: Record<DrawnButtonTone, string> = {
  filled: 'bg-brand text-on-brand',
  outline: 'border border-rule bg-ground text-ink',
};

const buttonSizeClasses: Record<DrawnButtonSize, string> = {
  base: 'h-11 text-drawn-base',
  small: 'h-9 text-drawn-sm',
};

/** A drawn button with no icon. */
export function DrawnButton({ label, tone = 'filled', size = 'base', className }: DrawnButtonProps) {
  return (
    <span
      className={classNames(
        'flex items-center justify-center whitespace-nowrap rounded-sm px-4 font-semibold',
        buttonSizeClasses[size],
        buttonToneClasses[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
