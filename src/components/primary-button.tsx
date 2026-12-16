import type { ComponentPropsWithoutRef } from 'react';
import { classNames } from './class-names';

/** `opening` is the default size, full width below `md`. */
export type PrimaryButtonVariant = 'default' | 'opening' | 'bar' | 'send';

const baseClasses =
  'inline-flex items-center justify-center rounded-sm bg-brand text-center text-on-brand ' +
  'transition-colors duration-150 motion-reduce:transition-none hover:bg-brand-dark ' +
  'disabled:cursor-progress disabled:hover:bg-brand aria-disabled:cursor-progress aria-disabled:hover:bg-brand ' +
  'focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand';

const variantClasses: Record<PrimaryButtonVariant, string> = {
  default: 'h-13.5 px-7 text-label',
  opening: 'h-13.5 w-full px-7 text-label md:w-auto',
  bar: 'h-11 px-5.5 text-small font-semibold md:h-10.5 md:px-5',
  send: 'mt-1.5 h-14.5 w-full px-7 text-label',
};

type PrimaryButtonOwnProps = {
  /** The label; it names the next action, or the current state while sending. */
  children: string;
  variant?: PrimaryButtonVariant;
};

export type PrimaryButtonLinkProps = PrimaryButtonOwnProps & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'href'>;

export type PrimaryButtonActionProps = PrimaryButtonOwnProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, 'children'>;

export type PrimaryButtonProps = PrimaryButtonLinkProps | PrimaryButtonActionProps;

/** The one filled button: an `a` when it navigates (`href` given), a `button` otherwise. */
export function PrimaryButton(props: PrimaryButtonProps) {
  if (props.href !== undefined) {
    const { children, variant = 'default', className, ...anchorProps } = props;
    return (
      <a {...anchorProps} className={classNames(baseClasses, variantClasses[variant], className)}>
        {children}
      </a>
    );
  }
  const { children, variant = 'default', className, type = 'button', href: _href, ...buttonProps } = props;
  return (
    <button {...buttonProps} type={type} className={classNames(baseClasses, variantClasses[variant], className)}>
      {children}
    </button>
  );
}
