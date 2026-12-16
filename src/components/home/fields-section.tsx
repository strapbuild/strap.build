import type { ReactNode } from 'react';
import { BlueBand } from '@/components/blue-band';
import { PageContainer } from '@/components/page-container';
import { RuledRow, RuledRowList } from '@/components/ruled-row-list';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { WorkList, type WorkListEntry } from '@/components/work-list';
import { type FieldText, type WorkListText, fieldsContent } from '@/content/fields';
import { AdminOrdersWindow } from './drawings/admin-orders-window';
import { AppHomePhone } from './drawings/app-home-phone';
import { ChatAndDocumentWindow } from './drawings/chat-and-document-window';
import { ConnectedServicesWindow } from './drawings/connected-services-window';
import { DashboardWindow } from './drawings/dashboard-window';
import { FineTuningWindow } from './drawings/fine-tuning-window';
import { WebBookingWindow } from './drawings/web-booking-window';
import { workListDrawings } from './work-list-drawings';

const headingId = 'fields-heading';
const workListHeadingId = 'work-list-heading';

/** Title and body of one field. */
function FieldRowText({ field }: { field: FieldText }) {
  return (
    <>
      <h3 className="text-title-phone md:text-title">{field.title}</h3>
      <p className="mt-3 max-w-measure text-body-phone text-ink-soft md:text-body">{field.body}</p>
    </>
  );
}

/** One field as a ruled row: text on the left, its drawing on the right from `lg`. */
function FieldTextMediaRow({ field, drawing }: { field: FieldText; drawing: ReactNode }) {
  return (
    <RuledRow variant="text-media" media={drawing}>
      <FieldRowText field={field} />
    </RuledRow>
  );
}

/** One cell of the pair row: text, then its drawing under it. */
function FieldPairCell({ field, drawing }: { field: FieldText; drawing: ReactNode }) {
  return (
    <>
      <FieldRowText field={field} />
      <div className="mt-8">{drawing}</div>
    </>
  );
}

/** The kinds of work taken on, then the closing line, on one pale block after the blue band. */
function WorkListBlock({ workList, closingLine }: { workList: WorkListText; closingLine: string }) {
  const entries: WorkListEntry[] = workList.items.map(({ id, title, line }) => {
    const Drawing = workListDrawings[id];
    return { title, line, drawing: <Drawing /> };
  });
  return (
    <Section as="div" variant="ground-pale" spacing="work-list">
      <PageContainer>
        <h3 id={workListHeadingId} className="text-title-phone text-ink md:text-title">
          {workList.heading}
        </h3>
        <WorkList labelledBy={workListHeadingId} entries={entries} className="mt-7 md:mt-9" />
        <p className="mt-11 text-statement-phone text-ink md:mt-16 md:text-statement">{closingLine}</p>
      </PageContainer>
    </Section>
  );
}

/** What gets built: seven fields with drawn examples, the last in the blue band, then the work list and a closing line. */
export function FieldsSection() {
  const {
    heading,
    adminSystem,
    webService,
    mobileApp,
    serverAndIntegration,
    dashboardAndAutomation,
    aiFeatures,
    modelFineTuning,
    workList,
    closingLine,
  } = fieldsContent;
  return (
    <Section id="fields" variant="ground-pale" spacing="fields" labelledBy={headingId}>
      <PageContainer>
        <SectionHeading id={headingId}>{heading}</SectionHeading>
        <RuledRowList>
          <FieldTextMediaRow field={adminSystem} drawing={<AdminOrdersWindow />} />
          <RuledRow variant="pair">
            <FieldPairCell field={webService} drawing={<WebBookingWindow />} />
            <FieldPairCell field={mobileApp} drawing={<AppHomePhone />} />
          </RuledRow>
          <FieldTextMediaRow field={serverAndIntegration} drawing={<ConnectedServicesWindow />} />
          <FieldTextMediaRow field={dashboardAndAutomation} drawing={<DashboardWindow />} />
          <FieldTextMediaRow field={aiFeatures} drawing={<ChatAndDocumentWindow />} />
        </RuledRowList>
      </PageContainer>
      <BlueBand heading={modelFineTuning.title} text={modelFineTuning.body}>
        <FineTuningWindow />
      </BlueBand>
      <WorkListBlock workList={workList} closingLine={closingLine} />
    </Section>
  );
}
