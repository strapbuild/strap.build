import { CareerTable } from '@/components/career-table';
import { FounderName } from '@/components/founder-name';
import { PageContainer } from '@/components/page-container';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { founderContent } from '@/content/founder';

const headingId = 'founder-heading';

/** The founder block: name, role line, career list, working line and the AI line. */
export function FounderSection() {
  const { heading, name, roleWord, roleLine, careerRows, workingLine, aiLine } = founderContent;
  return (
    <Section id="founder" variant="ground" spacing="founder" labelledBy={headingId}>
      <PageContainer>
        <SectionHeading id={headingId}>{heading}</SectionHeading>
        <div className="mt-11 grid gap-9 md:mt-18 lg:grid-cols-row-4-8 lg:gap-x-14">
          <FounderName name={name} role={roleWord} />
          <div>
            <p className="text-lead-phone text-ink md:text-lead">{roleLine}</p>
            <CareerTable rows={careerRows} className="mt-8" />
            <p className="mt-8 max-w-measure text-body-phone text-ink-soft md:text-body">{workingLine}</p>
            <p className="mt-3 max-w-measure text-body-phone text-ink-soft md:text-body">{aiLine}</p>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
