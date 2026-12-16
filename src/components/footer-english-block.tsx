import { englishFooterContent } from '@/content/company';

const headingId = 'footer-english-heading';

/** The English section of the footer, marked as English so it is not read as Korean. */
export function FooterEnglishBlock() {
  const { heading, introduction, details } = englishFooterContent;

  return (
    <section lang="en" aria-labelledby={headingId} className="border-t border-rule pt-6">
      <h2 id={headingId} className="text-small font-heading">
        {heading}
      </h2>
      <p className="mt-2 text-small text-ink-soft">{introduction}</p>
      <ul className="mt-4 grid gap-1.5 text-small text-ink-soft">
        {details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </section>
  );
}
