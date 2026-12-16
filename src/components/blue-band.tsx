import type { ReactNode } from 'react';
import { PageContainer } from './page-container';
import { Section } from './section';

export type BlueBandProps = {
  /** Rendered as an h3. */
  heading: string;
  text: ReactNode;
  /** The drawing beside the text from `lg`, under it below. */
  children: ReactNode;
};

/** The full-width brand-coloured band: heading and paragraph, then one drawing. */
export function BlueBand({ heading, text, children }: BlueBandProps) {
  return (
    <Section as="div" variant="brand" spacing="blue-band">
      <PageContainer className="grid grid-cols-1 gap-9 lg:grid-cols-row-4-8 lg:items-center lg:gap-x-14">
        <div className="min-w-0">
          <h3 className="text-title-phone text-on-brand md:text-title">{heading}</h3>
          <p className="mt-3 max-w-measure text-body-phone text-on-brand-soft md:text-body">{text}</p>
        </div>
        <div className="min-w-0">{children}</div>
      </PageContainer>
    </Section>
  );
}
