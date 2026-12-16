import type { ReactNode } from 'react';

export type ClientLogoHeightStep = 8 | 9 | 10 | 11;

export type ClientLogo = {
  src: string;
  /** Intrinsic size of the file, set on the `img` to reserve its box. */
  width: number;
  height: number;
  /** Height cap from `md`, adjusted per logo for equal optical height; below `md` every logo caps at 8. */
  maxHeightStep: ClientLogoHeightStep;
};

export type ClientLogoGridProps = {
  /** Id of the heading that names the list. */
  labelledBy: string;
  /** `ClientLogoCell` items in display order. */
  children: ReactNode;
};

/** Client names in a ruled grid: two across, three from `md`. */
export function ClientLogoGrid({ labelledBy, children }: ClientLogoGridProps) {
  return (
    <ul aria-labelledby={labelledBy} className="grid grid-cols-2 border-t border-ink md:grid-cols-3">
      {children}
    </ul>
  );
}

const logoHeightFromMd: Record<ClientLogoHeightStep, string> = {
  8: 'md:max-h-8',
  9: 'md:max-h-9',
  10: 'md:max-h-10',
  11: 'md:max-h-11',
};

export type ClientLogoCellProps = {
  /** Korean name of the organisation: the logo's alt text, or the cell text when there is no logo. */
  nameKo: string;
  logo?: ClientLogo;
};

/** One client: the logo file when one is given, otherwise the name as text. */
export function ClientLogoCell({ nameKo, logo }: ClientLogoCellProps) {
  return (
    <li className="flex h-17 min-w-0 items-center justify-start border-b border-rule pr-4 md:h-24">
      {logo ? (
        // Logo files are served as they are, without image optimisation, so a plain img is used.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo.src}
          alt={nameKo}
          width={logo.width}
          height={logo.height}
          loading="lazy"
          decoding="async"
          className={`h-auto max-h-8 w-auto max-w-full object-contain ${logoHeightFromMd[logo.maxHeightStep]}`}
        />
      ) : (
        <span className="text-title-phone font-medium text-ink md:text-title md:font-medium">{nameKo}</span>
      )}
    </li>
  );
}
