import { ClientLogoCell, ClientLogoGrid } from '@/components/client-logo-grid';
import { PageContainer } from '@/components/page-container';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { clientsContent } from '@/content/clients';

const headingId = 'clients-heading';

/** The clients block: a heading and the list of client names or logos. */
export function ClientsSection() {
  const { heading, entries } = clientsContent;
  return (
    <Section id="clients" variant="ground" spacing="clients" labelledBy={headingId}>
      <PageContainer className="grid gap-9 lg:grid-cols-row-4-8 lg:gap-x-10">
        <SectionHeading id={headingId} variant="minor">
          {heading}
        </SectionHeading>
        <ClientLogoGrid labelledBy={headingId}>
          {entries.map(({ nameKo, logo }) => (
            <ClientLogoCell key={nameKo} nameKo={nameKo} logo={logo} />
          ))}
        </ClientLogoGrid>
      </PageContainer>
    </Section>
  );
}
