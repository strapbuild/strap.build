import { type DrawnIconName, drawnIconId } from './drawn-icon-names';

export type DrawnIconProps = {
  name: DrawnIconName;
  /** Size and colour classes, for example `h-4 w-4 text-brand`; the stroke follows `currentColor`. */
  className: string;
};

/** One icon from `DrawnIconSprite`, for use inside a drawn screen only. */
export function DrawnIcon({ name, className }: DrawnIconProps) {
  return (
    <svg aria-hidden="true" className={className}>
      <use href={`#${drawnIconId(name)}`} />
    </svg>
  );
}
