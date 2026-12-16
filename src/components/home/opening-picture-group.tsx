import { FounderPhoto } from '@/components/founder-photo';
import { OpeningAdminDrawing } from './drawings/opening-admin-drawing';
import { OpeningPhoneDrawing } from './drawings/opening-phone-drawing';

/** From `md` every picture sits in the same grid cell, so they overlap by their own offsets. */
const stackedInStage = 'md:col-start-1 md:row-start-1 md:self-start';

export type OpeningPictureGroupProps = {
  photoAlt: string;
};

/**
 * The founder's photo first, then two drawn example screens.
 * Below `md` they stack in one column; from `md` they overlap on a stage,
 * the drawings only over the photo's edges and never over the face.
 */
export function OpeningPictureGroup({ photoAlt }: OpeningPictureGroupProps) {
  return (
    <div className="flex w-full flex-col items-start gap-5 md:grid md:max-w-155 md:gap-0">
      <FounderPhoto alt={photoAlt} className={`w-full max-w-photo md:w-100 md:justify-self-start ${stackedInStage}`} />
      {/* Above the phone: where the stage is narrow the phone's corner would otherwise hide this window's example label. */}
      <OpeningAdminDrawing className={`w-full max-w-photo md:z-10 md:ml-10 md:mt-100 md:w-80 md:justify-self-start ${stackedInStage}`} />
      <OpeningPhoneDrawing className={`md:mt-8 md:justify-self-end ${stackedInStage}`} />
    </div>
  );
}
