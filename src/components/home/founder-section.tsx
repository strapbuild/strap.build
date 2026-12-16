import { CareerTable } from '@/components/career-table';
import { PageContainer } from '@/components/page-container';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { founderContent } from '@/content/founder';

const headingId = 'founder-heading';

/**
 * The founder block: the heading on the left, the career list with the working line and the AI line on the right.
 * Below `lg` one column, the list at the heading-to-first-row spacing. The column gap stays narrower until `xl`,
 * so the heading keeps two lines at the narrowest two-column width.
 * The name, role word and role line sit in the opening, under the photo.
 */
export function FounderSection() {
  const { heading, careerRows, workingLine, aiLine } = founderContent;
  return (
    <Section id="founder" variant="ground" spacing="founder" labelledBy={headingId}>
      <PageContainer className="grid gap-y-11 md:gap-y-18 lg:grid-cols-row-4-7 lg:gap-x-12 xl:gap-x-16">
        <SectionHeading id={headingId}>{heading}</SectionHeading>
        <div>
          <CareerTable rows={careerRows} />
          <p className="mt-8 max-w-measure text-body-phone text-ink-soft md:text-body">{workingLine}</p>
          <p className="mt-3 max-w-measure text-body-phone text-ink-soft md:text-body">{aiLine}</p>
        </div>
      </PageContainer>
    </Section>
  );
}
