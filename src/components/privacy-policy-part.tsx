import type { PolicyLine, PolicyPart, PolicyProcessor } from '@/app/privacy-policy/privacy-policy-text';
import { PrivacyPolicyProcessorTable } from './privacy-policy-processor-table';
import { RuledRow } from './ruled-row-list';

const paragraphClasses = 'text-body-phone text-ink md:text-body';

/** One line of the policy; the effective date inside it is a `time`. */
export function PrivacyPolicyLine({ line, className }: { line: PolicyLine; className?: string }) {
  return (
    <p className={className}>
      {line.map((segment, index) =>
        segment.kind === 'date' ? (
          <time key={index} dateTime={segment.iso}>
            {segment.label}
          </time>
        ) : (
          segment.text
        ),
      )}
    </p>
  );
}

function PrivacyPolicyLines({ lines, className }: { lines: readonly PolicyLine[]; className: string }) {
  if (lines.length === 0) {
    return null;
  }
  return (
    <div className={className}>
      {lines.map((line, index) => (
        <PrivacyPolicyLine key={index} line={line} className={paragraphClasses} />
      ))}
    </div>
  );
}

function PrivacyPolicyProcessor({ processor, id }: { processor: PolicyProcessor; id: string }) {
  return (
    <section aria-labelledby={id} className="mt-7">
      <h3 id={id} className="text-body-phone font-heading text-ink md:text-body md:font-heading">
        {processor.name}
      </h3>
      <PrivacyPolicyProcessorTable rows={processor.rows} labelledBy={id} className="mt-3" />
    </section>
  );
}

export type PrivacyPolicyPartProps = {
  part: PolicyPart;
  /** Position of the part, one-based; makes the ids of its processors unique. */
  position: number;
};

/** One numbered part of the policy as a ruled row: its heading, then its lines, processors and closing lines. */
export function PrivacyPolicyPart({ part, position }: PrivacyPolicyPartProps) {
  return (
    <RuledRow variant="stack">
      <h2 className="max-w-heading text-title-phone text-ink md:text-title">{part.heading}</h2>
      <div className="mt-4">
        <PrivacyPolicyLines lines={part.lines} className="space-y-3" />
        {part.processors.map((processor, index) => (
          <PrivacyPolicyProcessor key={processor.name} processor={processor} id={`privacy-part-${position}-processor-${index + 1}`} />
        ))}
        <PrivacyPolicyLines lines={part.closingLines} className="mt-7 space-y-3" />
      </div>
    </RuledRow>
  );
}
