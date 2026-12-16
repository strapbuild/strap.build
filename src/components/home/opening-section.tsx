import { PageContainer } from '@/components/page-container';
import { Section } from '@/components/section';
import { founderContent } from '@/content/founder';
import { openingContent } from '@/content/opening';
import { OpeningButton } from './opening-button';
import { OpeningPortrait } from './opening-portrait';

const headingId = 'opening-heading';
const inquiryFormId = 'inquiry-form';

function OpeningText() {
  const { companyName, descriptor, mainMessage, supports, buttonLabel } = openingContent;
  return (
    <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
      <p className="mb-7 flex flex-wrap items-baseline gap-3 md:mb-8">
        <span className="text-label text-ink">{companyName}</span>
        <span className="text-small text-muted">{descriptor}</span>
      </p>
      <h1 id={headingId} className="text-balance text-display-narrow text-ink sm:text-display-phone md:text-display">
        {mainMessage}
      </h1>
      <div className="mt-5 grid max-w-xl gap-2.5 md:mt-7">
        {supports.map((support) => (
          <p key={support} className="text-pretty text-lead-phone text-ink-soft md:text-lead">
            {support}
          </p>
        ))}
      </div>
      <OpeningButton label={buttonLabel} targetId={inquiryFormId} className="mt-7 md:mt-10" />
    </div>
  );
}

/**
 * The first screen: who we are, the main message, two supports, the button, and the captioned portrait.
 * From `lg` the text sits left and ends on the photo's bottom edge; the caption hangs below the photo.
 * The column gap stays narrower until `xl`, so the first half of the headline keeps one line at the narrowest two-column width.
 */
export function OpeningSection() {
  const { name, roleWord, roleLine } = founderContent;
  return (
    <Section id="opening" variant="ground" spacing="opening" labelledBy={headingId}>
      <PageContainer className="grid gap-9 lg:grid-cols-opening-portrait lg:gap-x-6 lg:gap-y-0 xl:gap-x-10">
        <OpeningText />
        <OpeningPortrait photoAlt={openingContent.photoAlt} name={name} roleWord={roleWord} roleLine={roleLine} />
      </PageContainer>
    </Section>
  );
}
