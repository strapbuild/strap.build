import type { ReactNode } from 'react';
import { BlueBand } from '@/components/blue-band';
import { PageContainer } from '@/components/page-container';
import { RuledRow, RuledRowList } from '@/components/ruled-row-list';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { type FieldText, fieldsContent } from '@/content/fields';
import { AdminOrdersWindow } from './drawings/admin-orders-window';
import { AppHomePhone } from './drawings/app-home-phone';
import { ChatAndDocumentWindow } from './drawings/chat-and-document-window';
import { ConnectedServicesWindow } from './drawings/connected-services-window';
import { DashboardWindow } from './drawings/dashboard-window';
import { FineTuningWindow } from './drawings/fine-tuning-window';
import { WebBookingWindow } from './drawings/web-booking-window';

const headingId = 'fields-heading';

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

/** What gets built: seven fields with drawn examples, the last in the blue band, then a closing line. */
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
      <Section as="div" variant="ground-pale" spacing="closing-line">
        <PageContainer>
          <p className="text-statement-phone text-ink md:text-statement">{closingLine}</p>
        </PageContainer>
      </Section>
    </Section>
  );
}
