import { PageContainer } from '@/components/page-container';
import { PrimaryButton } from '@/components/primary-button';
import { Section } from '@/components/section';
import { notFoundContent, notFoundMetadata } from '@/content/not-found';
import type { Metadata } from 'next';

export const metadata: Metadata = notFoundMetadata;

export default function NotFoundPage() {
  const { heading, text, buttonLabel, buttonHref } = notFoundContent;
  return (
    <main>
      <Section variant="ground" spacing="not-found">
        <PageContainer>
          <h1 className="text-heading-phone text-ink md:text-heading">{heading}</h1>
          <p className="mt-5 text-lead-phone text-ink-soft md:text-lead">{text}</p>
          <PrimaryButton href={buttonHref} className="mt-9">
            {buttonLabel}
          </PrimaryButton>
        </PageContainer>
      </Section>
    </main>
  );
}
