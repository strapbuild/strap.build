import { companyFooterContent } from '@/content/company';
import { StrapbuildLogo } from './strapbuild-logo';
import { TextLink } from './text-link';

/** The Korean company block: logo, company name, company facts and the privacy policy link. */
export function FooterCompanyBlock() {
  const { logoLabel, companyName, facts, privacyLinkLabel, privacyLinkHref } = companyFooterContent;

  return (
    <div>
      <StrapbuildLogo label={logoLabel} className="mb-6 h-11 w-32.5 text-brand" />
      <p className="mb-1.5 text-body font-heading">{companyName}</p>
      <dl className="grid gap-1.5 text-small text-ink-soft">
        {facts.map((fact) => (
          <div key={fact.term} className="flex flex-wrap gap-x-2.5">
            <dt className="shrink-0 text-muted">{fact.term}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <TextLink href={privacyLinkHref} variant="plain" className="mt-6 inline-block text-small">
        {privacyLinkLabel}
      </TextLink>
    </div>
  );
}
