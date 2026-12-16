import { forwardRef } from 'react';
import { inquiryFormContent, type InquiryOriginOption, inquiryOriginOptions } from '@/content/inquiry-form';
import { isPlatformOrigin } from '@/lib/inquiry-form/inquiry-form-state';
import { type InquiryOriginCode, type NormalisedInquiry } from '@/lib/inquiry-form/validate-inquiry';

export type InquirySentProps = {
  /** The inquiry as it was sent. */
  inquiry: NormalisedInquiry;
};

type RecapRow = { key: string; label: string; value: string };

const focusRingClassName: string =
  'focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand';

function originLabel(origin: InquiryOriginCode): string {
  const option: InquiryOriginOption | undefined = inquiryOriginOptions.find(
    (candidate: InquiryOriginOption): boolean => candidate.code === origin,
  );
  return option?.label ?? inquiryFormContent.sent.emptyOrigin;
}

function replyLine(origin: InquiryOriginCode): string {
  const { sent } = inquiryFormContent;
  return isPlatformOrigin(origin) ? sent.platformReplyLines[origin] : sent.replyLine;
}

function recapRows(inquiry: NormalisedInquiry): readonly RecapRow[] {
  const { recapLabels, emptyContact } = inquiryFormContent.sent;
  return [
    { key: 'name', label: recapLabels.name, value: inquiry.name },
    { key: 'contact', label: recapLabels.contact, value: inquiry.contact === '' ? emptyContact : inquiry.contact },
    { key: 'origin', label: recapLabels.origin, value: originLabel(inquiry.origin) },
    { key: 'message', label: recapLabels.message, value: inquiry.message },
  ];
}

/** Shown in place of the form once the inquiry is accepted: the confirmation and the only record of what was sent. */
export const InquirySent = forwardRef<HTMLHeadingElement, InquirySentProps>(function InquirySent({ inquiry }, headingRef) {
  const { sent } = inquiryFormContent;
  return (
    <div>
      <h3 ref={headingRef} tabIndex={-1} className={`text-title-phone md:text-title ${focusRingClassName}`}>
        {sent.heading}
      </h3>
      <p className="mt-3 text-body-phone text-ink-soft md:text-body">{replyLine(inquiry.origin)}</p>
      <h4 className="mt-8 text-label">{sent.recapHeading}</h4>
      <dl className="border-t border-rule">
        {recapRows(inquiry).map((row: RecapRow) => (
          <div key={row.key} className="border-b border-rule py-3">
            <dt className="text-small text-muted">{row.label}</dt>
            <dd className="whitespace-pre-line break-words text-body-phone text-ink md:text-body">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-small text-muted">{sent.closingLine}</p>
    </div>
  );
});
