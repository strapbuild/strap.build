import { PageContainer } from '@/components/page-container';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { TextLink } from '@/components/text-link';
import { inquiryFormContent } from '@/content/inquiry-form';
import { InquiryForm } from './inquiry-form';

const sectionId = 'inquiry-form';
const headingId = 'inquiry-form-heading';
/** With scripting off the form could never send, so it is not displayed at all. */
const noScriptFormRule = `#${sectionId} form { display: none; }`;
const privacyPolicyPath = '/privacy-policy';
const headingFocusRingClassName: string =
  'focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand';

/** The inquiry block: intro, the form (or the no-script notice) and the personal-information notice. */
export function InquiryFormSection() {
  const { heading, introLines, noScript, privacyNotice } = inquiryFormContent;
  const [firstIntroLine, secondIntroLine] = introLines;
  return (
    <Section id={sectionId} variant="ground-pale" spacing="inquiry-form" labelledBy={headingId}>
      <PageContainer className="grid gap-9 lg:grid-cols-inquiry lg:gap-x-18">
        <div>
          <SectionHeading id={headingId} tabIndex={-1} className={headingFocusRingClassName}>
            {heading}
          </SectionHeading>
          <p className="mt-5 text-lead-phone text-ink-soft md:text-lead">{firstIntroLine}</p>
          <p className="mt-2 text-lead-phone text-ink-soft md:text-lead">{secondIntroLine}</p>
        </div>
        <div className="min-w-0 max-w-form">
          <noscript>
            <style>{noScriptFormRule}</style>
            <p className="text-small text-ink">{noScript}</p>
          </noscript>
          <InquiryForm />
          <p className="mt-6 text-small text-muted">
            {privacyNotice.text}
            <br />
            <TextLink href={privacyPolicyPath} variant="inline">
              {privacyNotice.linkText}
            </TextLink>
          </p>
        </div>
      </PageContainer>
    </Section>
  );
}
