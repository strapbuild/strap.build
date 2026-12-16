import { roomPictureId } from './room-picture-symbol';

export type DrawnRoomPictureProps = {
  /** Size and corner classes, for example `h-24 w-full rounded-sm`; the picture fills the box and crops to it. */
  className: string;
};

/** The room scene from `DrawnIconSprite`, for a space card or row inside a drawn screen. */
export function DrawnRoomPicture({ className }: DrawnRoomPictureProps) {
  return (
    <svg aria-hidden="true" className={className}>
      <use href={`#${roomPictureId}`} />
    </svg>
  );
}
