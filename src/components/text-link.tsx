import type { ReactNode } from 'react';
import { classNames } from './class-names';

export type TextLinkVariant = 'inline' | 'plain';

const variantClasses: Record<TextLinkVariant, string> = {
  inline: 'text-brand',
  plain: '',
};

export type TextLinkProps = {
  href: string;
  children: ReactNode;
  /** `inline` is brand coloured; `plain` keeps the surrounding text colour. */
  variant: TextLinkVariant;
  className?: string;
};

/** An underlined text link; a plain `a`, so it also works without scripting. */
export function TextLink({ href, children, variant, className }: TextLinkProps) {
  return (
    <a
      href={href}
      className={classNames(
        'font-semibold underline underline-offset-4',
        'focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
