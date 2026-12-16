import { FounderPhoto, founderPhotoFilesExist } from '@/components/founder-photo';

export type OpeningPortraitProps = {
  photoAlt: string;
  name: string;
  roleWord: string;
  roleLine: string;
};

/**
 * The founder's photo with a small caption under it: name and role word on one baseline, then the role line.
 * Nothing overlaps the photo. Rendered not at all, caption included, when the photo files are missing.
 * From `lg` the figure gives its box up (`contents`), so the photo sits in the opening grid's first row,
 * bottom aligned like the text beside it, and the caption in the second row under the photo.
 */
export function OpeningPortrait({ photoAlt, name, roleWord, roleLine }: OpeningPortraitProps) {
  if (!founderPhotoFilesExist()) {
    return null;
  }
  return (
    <figure className="w-full max-w-photo md:w-100 lg:contents">
      <FounderPhoto alt={photoAlt} className="w-full lg:col-start-2 lg:row-start-1 lg:w-100 lg:self-end" />
      <figcaption className="mt-4 lg:col-start-2 lg:row-start-2 lg:w-100">
        <p className="flex flex-wrap items-baseline gap-2">
          <span className="text-label text-ink">{name}</span>
          <span className="text-small text-muted">{roleWord}</span>
        </p>
        <p className="text-small text-muted">{roleLine}</p>
      </figcaption>
    </figure>
  );
}
