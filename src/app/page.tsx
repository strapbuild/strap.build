import { CompanyFooter } from '@/components/company-footer';
import { DrawnIconSprite } from '@/components/drawn/drawn-icon-sprite';
import { HeaderBar } from '@/components/header-bar';
import { ClientsSection } from '@/components/home/clients-section';
import { FieldsSection } from '@/components/home/fields-section';
import { FounderSection } from '@/components/home/founder-section';
import { InquiryFormSection } from '@/components/home/inquiry-form-section';
import { OpeningSection } from '@/components/home/opening-section';
import { QuoteAndCareSection } from '@/components/home/quote-and-care-section';
import { WayOfWorkingSection } from '@/components/home/way-of-working-section';
import { homeMetadata } from '@/content/home-metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <HeaderBar />
      <main>
        <OpeningSection />
        <FounderSection />
        <WayOfWorkingSection />
        <QuoteAndCareSection />
        <FieldsSection />
        <ClientsSection />
        <InquiryFormSection />
      </main>
      <CompanyFooter />
      <DrawnIconSprite />
    </>
  );
}
