import { existsSync } from 'node:fs';
import { join } from 'node:path';
import defaultTheme from 'tailwindcss/defaultTheme';
import config from '../../tailwind.config';
import { classNames } from './class-names';

/** Served copies of the portrait, made from the source file by the encode script. */
const photoBasePath = '/images/founder-photo';
const photoWidth = 1024;
const photoHeight = 1536;
const smallWidth = 640;

const sourceSet = (extension: 'avif' | 'webp'): string =>
  `${photoBasePath}-${smallWidth}.${extension} ${smallWidth}w, ${photoBasePath}-${photoWidth}.${extension} ${photoWidth}w`;
const fallbackPath = `${photoBasePath}-${photoWidth}.jpg`;

const servedPaths: readonly string[] = [
  `${photoBasePath}-${smallWidth}.avif`,
  `${photoBasePath}-${photoWidth}.avif`,
  `${photoBasePath}-${smallWidth}.webp`,
  `${photoBasePath}-${photoWidth}.webp`,
  fallbackPath,
];

const themeValue = (group: unknown, key: string): string => {
  const value = typeof group === 'object' && group !== null ? (group as Record<string, unknown>)[key] : undefined;
  if (typeof value !== 'string') {
    throw new Error(`Theme value "${key}" is missing.`);
  }
  return value;
};

/** From `md` the photo is `w-100`; below it fills the page width less both gutters, capped at `max-w-photo`. */
const photoSizes = (): string => {
  const desktopMinWidth = themeValue(config.theme?.screens, 'md');
  const desktopWidth = themeValue(config.theme?.extend?.spacing, '100');
  const phoneGutter = themeValue(defaultTheme.spacing, '5');
  const maxWidth = themeValue(config.theme?.extend?.maxWidth, 'photo');
  return `(min-width: ${desktopMinWidth}) ${desktopWidth}, min(calc(100vw - 2 * ${phoneGutter}), ${maxWidth})`;
};

/** True when every served copy of the photo is present; read when the page is built. */
export const founderPhotoFilesExist = (): boolean => servedPaths.every((path) => existsSync(join(process.cwd(), 'public', path)));

export type FounderPhotoProps = {
  alt: string;
  /** Size and placement classes for the picture as a whole. */
  className?: string;
};

/**
 * The founder's portrait, cropped only by CSS, loaded at once because it is on the first screen.
 * Left out entirely when its files are missing: no frame, no placeholder.
 */
export function FounderPhoto({ alt, className }: FounderPhotoProps) {
  if (!founderPhotoFilesExist()) {
    return null;
  }
  const sizes = photoSizes();
  return (
    <picture className={classNames('block', className)}>
      <source type="image/avif" srcSet={sourceSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={sourceSet('webp')} sizes={sizes} />
      <img
        src={fallbackPath}
        alt={alt}
        width={photoWidth}
        height={photoHeight}
        loading="eager"
        decoding="async"
        // React 18 does not know the camel-case prop yet; the lower-case attribute reaches the HTML unchanged.
        {...{ fetchpriority: 'high' }}
        className="block aspect-portrait h-auto w-full rounded-md bg-ground-photo object-cover object-photo"
      />
    </picture>
  );
}
