import { FooterCompanyBlock } from './footer-company-block';
import { FooterEnglishBlock } from './footer-english-block';
import { PageContainer } from './page-container';
import { Section } from './section';

/** The last block of the home page: company details, the privacy policy link and the English section. */
export function CompanyFooter() {
  return (
    <Section as="footer" id="company-footer" variant="ground" spacing="footer">
      <PageContainer className="grid gap-9 lg:grid-cols-inquiry lg:gap-x-18">
        <FooterCompanyBlock />
        <FooterEnglishBlock />
      </PageContainer>
    </Section>
  );
}
