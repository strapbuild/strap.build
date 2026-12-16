import { PageContainer } from '@/components/page-container';
import { Section } from '@/components/section';
import { openingContent } from '@/content/opening';
import { OpeningButton } from './opening-button';
import { OpeningPictureGroup } from './opening-picture-group';

const headingId = 'opening-heading';
const inquiryFormId = 'inquiry-form';

function OpeningText() {
  const { companyName, descriptor, mainMessage, supports, buttonLabel } = openingContent;
  return (
    <div>
      <p className="mb-7 flex flex-wrap items-baseline gap-3 md:mb-8">
        <span className="text-label text-ink">{companyName}</span>
        <span className="text-small text-muted">{descriptor}</span>
      </p>
      <h1 id={headingId} className="text-display-narrow text-ink sm:text-display-phone md:text-display">
        {mainMessage}
      </h1>
      <div className="mt-5 grid max-w-xl gap-2.5 md:mt-7">
        {supports.map((support) => (
          <p key={support} className="text-lead-phone text-ink-soft md:text-lead">
            {support}
          </p>
        ))}
      </div>
      <OpeningButton label={buttonLabel} targetId={inquiryFormId} className="mt-7 md:mt-10" />
    </div>
  );
}

/** The first screen: who we are, the main message, two supports, the button, and the picture group. */
export function OpeningSection() {
  return (
    <Section id="opening" variant="ground" spacing="opening" labelledBy={headingId}>
      <PageContainer className="grid gap-9 xl:grid-cols-opening xl:items-center xl:gap-x-10">
        <OpeningText />
        <OpeningPictureGroup photoAlt={openingContent.photoAlt} />
      </PageContainer>
    </Section>
  );
}
