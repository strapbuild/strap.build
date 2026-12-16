import type { PolicyProcessorRowSource } from '@/app/privacy-policy/privacy-policy-text';
import { classNames } from './class-names';

export type PrivacyPolicyProcessorTableProps = {
  rows: readonly PolicyProcessorRowSource[];
  /** Id of the heading that names the processor. */
  labelledBy: string;
  className?: string;
};

/** The facts of one processor as a two-column table: label, then value. */
export function PrivacyPolicyProcessorTable({ rows, labelledBy, className }: PrivacyPolicyProcessorTableProps) {
  return (
    <table aria-labelledby={labelledBy} className={classNames('w-full table-fixed border-t border-ink', className)}>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-b border-rule">
            <th scope="row" className="w-24 py-4 pr-4 text-left align-top text-small font-medium text-muted md:w-32">
              {row.label}
            </th>
            <td className="py-4 align-top text-body-phone text-ink md:text-body">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
