import type { ComponentType } from 'react';
import { PageContainer } from '@/components/page-container';
import { PromiseList, PromiseRow } from '@/components/promise-row';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { type WayOfWorkingPromiseId, wayOfWorkingContent } from '@/content/way-of-working';
import { FunctionListSheet } from './drawings/function-list-sheet';
import { QuestionsWindow } from './drawings/questions-window';
import { SourceCodeWindow } from './drawings/source-code-window';
import { WeeklyDemoWindow } from './drawings/weekly-demo-window';

const headingId = 'way-of-working-heading';

const promiseDrawings: Record<WayOfWorkingPromiseId, ComponentType> = {
  'function-list': FunctionListSheet,
  questions: QuestionsWindow,
  'weekly-demo': WeeklyDemoWindow,
  'source-code': SourceCodeWindow,
};

/** How the work runs: four numbered promises, each beside a drawn example. */
export function WayOfWorkingSection() {
  return (
    <Section id="way-of-working" variant="ground-pale" spacing="way-of-working" labelledBy={headingId}>
      <PageContainer>
        <SectionHeading id={headingId}>{wayOfWorkingContent.heading}</SectionHeading>
        <PromiseList>
          {wayOfWorkingContent.promises.map((promise, index) => {
            const Drawing = promiseDrawings[promise.id];
            return (
              <PromiseRow key={promise.id} number={index + 1} title={promise.title} text={promise.text}>
                <Drawing />
              </PromiseRow>
            );
          })}
        </PromiseList>
      </PageContainer>
    </Section>
  );
}
