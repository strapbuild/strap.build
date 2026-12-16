import { classNames } from './class-names';

export type FounderNameProps = {
  name: string;
  /** The role word set after the name. */
  role: string;
  className?: string;
};

/** The founder's name with the role word on the same baseline. */
export function FounderName({ name, role, className }: FounderNameProps) {
  return (
    <p className={classNames('flex flex-wrap items-baseline gap-3', className)}>
      <span className="text-heading-minor-phone text-ink md:text-heading-minor">{name}</span>
      <span className="text-lead-phone font-medium text-muted md:text-lead md:font-medium">{role}</span>
    </p>
  );
}
