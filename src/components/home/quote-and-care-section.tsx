import type { ReactNode } from 'react';
import { PageContainer } from '@/components/page-container';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { quoteAndCareContent, type QuoteAndCareBlock } from '@/content/quote-and-care';
import { ExtraCostDrawing } from './drawings/extra-cost-drawing';
import { QuoteSheetDrawing } from './drawings/quote-sheet-drawing';
import { RepairPeriodDrawing } from './drawings/repair-period-drawing';

const headingId = 'quote-and-care-heading';

/** Title and body of one block; the drawing follows as `children`. */
function QuoteBlockText({ block }: { block: QuoteAndCareBlock }) {
  return (
    <>
      <h3 className="text-title-phone md:text-title">{block.title}</h3>
      <p className="mt-3 text-body-phone text-ink-soft md:text-body">{block.body}</p>
    </>
  );
}

/**
 * One item of the side list: a top rule and the ruled-row rhythm below `lg`;
 * from `lg` the first item starts flush with the top of the grid, with no rule above it.
 */
function QuoteSideItem({ children }: { children: ReactNode }) {
  return (
    <li className="min-w-0 border-t border-rule py-11 last:pb-0 md:py-14 md:last:pb-0 lg:first:border-t-0 lg:first:pt-0">{children}</li>
  );
}

/** How a quote is made, when extra cost arises and the free repair period, each with a drawn example. */
export function QuoteAndCareSection() {
  const { heading, quoteByFunction, extraCost, repairPeriod } = quoteAndCareContent;
  return (
    <Section id="quote-and-care" variant="ground" spacing="quote-and-care" labelledBy={headingId}>
      <PageContainer>
        <SectionHeading id={headingId}>{heading}</SectionHeading>
        <div className="mt-11 grid gap-9 md:mt-18 lg:grid-cols-quote lg:items-start lg:gap-x-18">
          <div className="min-w-0">
            <QuoteBlockText block={quoteByFunction} />
            <QuoteSheetDrawing className="mt-8" />
          </div>
          <ul className="min-w-0">
            <QuoteSideItem>
              <QuoteBlockText block={extraCost} />
              <ExtraCostDrawing className="mt-6" />
            </QuoteSideItem>
            <QuoteSideItem>
              <QuoteBlockText block={repairPeriod} />
              <RepairPeriodDrawing className="mt-6" />
            </QuoteSideItem>
          </ul>
        </div>
      </PageContainer>
    </Section>
  );
}
