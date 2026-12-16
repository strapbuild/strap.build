import { FounderPhoto } from '@/components/founder-photo';
import { classNames } from '@/components/class-names';

export type OpeningPortraitProps = {
  photoAlt: string;
  name: string;
  roleWord: string;
  roleLine: string;
  className?: string;
};

/**
 * The founder's photo with a small caption under it: name and role word on one baseline, then the role line.
 * Nothing overlaps the photo. From `lg` the figure joins the opening grid's two rows,
 * so the text beside it can line up with the photo's bottom edge while the caption hangs below.
 */
export function OpeningPortrait({ photoAlt, name, roleWord, roleLine, className }: OpeningPortraitProps) {
  return (
    <figure className={classNames('w-full max-w-photo md:w-100 lg:grid lg:grid-rows-subgrid', className)}>
      <FounderPhoto alt={photoAlt} className="w-full" />
      <figcaption className="mt-4">
        <p className="flex flex-wrap items-baseline gap-2">
          <span className="text-label text-ink">{name}</span>
          <span className="text-small text-muted">{roleWord}</span>
        </p>
        <p className="text-small text-muted">{roleLine}</p>
      </figcaption>
    </figure>
  );
}
