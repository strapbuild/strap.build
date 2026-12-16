import { PageContainer } from '@/components/page-container';
import { PrivacyPolicyBackLink } from '@/components/privacy-policy-back-link';
import { PrivacyPolicyLine, PrivacyPolicyPart } from '@/components/privacy-policy-part';
import { RuledRowList } from '@/components/ruled-row-list';
import { Section } from '@/components/section';
import type { Metadata } from 'next';
import {
  privacyPolicyBackLabel,
  privacyPolicyHeading,
  privacyPolicyPageDescription,
  privacyPolicyPageTitle,
  privacyPolicyPageUrl,
  privacyPolicyText,
} from './privacy-policy-text';

export const metadata: Metadata = {
  metadataBase: new URL(privacyPolicyPageUrl),
  title: privacyPolicyPageTitle,
  description: privacyPolicyPageDescription,
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    title: privacyPolicyPageTitle,
    description: privacyPolicyPageDescription,
    url: privacyPolicyPageUrl,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Section variant="ground" spacing="privacy-policy">
        <PageContainer>
          <div className="max-w-measure">
            <PrivacyPolicyBackLink>{privacyPolicyBackLabel}</PrivacyPolicyBackLink>
            <h1 className="mt-11 text-heading-phone text-ink md:mt-14 md:text-heading">{privacyPolicyHeading}</h1>
            <PrivacyPolicyLine line={privacyPolicyText.intro} className="mt-7 text-lead-phone text-ink-soft md:text-lead" />
            <PrivacyPolicyLine line={privacyPolicyText.dateLine} className="mt-3 text-small tabular-nums text-muted" />
            <RuledRowList className="border-b border-rule-strong">
              {privacyPolicyText.parts.map((part, index) => (
                <PrivacyPolicyPart key={part.heading} part={part} position={index + 1} />
              ))}
            </RuledRowList>
          </div>
        </PageContainer>
      </Section>
    </main>
  );
}
