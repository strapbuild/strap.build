export type ExampleLabelProps = {
  /** Placement classes only, for example `ml-auto`. */
  className?: string;
};

/** The word that marks every drawn screen as an example. */
export function ExampleLabel({ className = '' }: ExampleLabelProps) {
  return <span className={`whitespace-nowrap text-drawn-xs font-semibold text-brand ${className}`.trim()}>예시</span>;
}
