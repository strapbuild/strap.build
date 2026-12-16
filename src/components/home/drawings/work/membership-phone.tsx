import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnNote } from '@/components/drawn/drawn-note';
import { DrawnPhone } from '@/components/drawn/drawn-phone';

const membershipTexts = {
  ariaLabel: '예시 화면: 매장 멤버십과 예약 앱',
  storeName: '○○카페',
  stampTitle: '스탬프',
  coupons: '쿠폰 2장',
  bookingLabel: '다음 예약',
  bookingTime: '토요일 오후 2:00',
  noteLabel: '예약 알림',
  noteText: '내일 오후 2시 예약이 있습니다.',
} as const;

const stampCount = 10;
const filledStampCount = 7;

/** Ten round stamps in two rows of five; the first seven are filled. */
function StampGrid() {
  return (
    <ul className="grid grid-cols-5 gap-x-2 gap-y-1.5">
      {Array.from({ length: stampCount }, (_, index) => {
        const filled = index < filledStampCount;
        return (
          <li
            key={index}
            className={classNames(
              'flex h-7 w-7 items-center justify-center rounded-full',
              filled ? 'bg-brand text-on-brand' : 'border-1.5 border-dashed border-brand-200 bg-ground',
            )}
          >
            {filled ? <DrawnIcon name="check" className="h-4 w-4" /> : null}
          </li>
        );
      })}
    </ul>
  );
}

/** The store's membership screen: name, stamp card with coupons, next booking. */
function MembershipScreen() {
  const texts = membershipTexts;
  return (
    <div className="flex flex-col gap-2.5 px-4">
      <p className="text-drawn-title">{texts.storeName}</p>
      <div className="rounded-sm bg-brand-50 p-3">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="text-drawn-sm font-semibold">{texts.stampTitle}</span>
          <span className="whitespace-nowrap text-drawn-xs font-semibold text-brand">{texts.coupons}</span>
        </div>
        <StampGrid />
      </div>
      <div className="flex items-center gap-3 rounded-sm border border-rule-strong px-3 py-2.5">
        <DrawnIcon name="calendar" className="h-5 w-5 shrink-0 text-brand" />
        <div className="min-w-0">
          <p className="text-drawn-xs text-muted">{texts.bookingLabel}</p>
          <p className="whitespace-nowrap font-semibold">{texts.bookingTime}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Drawn store app: stamp card, coupons and the next booking on a small phone cut by the slot's bottom edge.
 * The booking reminder sits beside the phone where the slot is wide enough; where it is not, it wraps below the cut and is not seen.
 */
export function MembershipPhone() {
  return (
    <DrawnFrame label={membershipTexts.ariaLabel} className="h-full">
      <div className="flex flex-wrap items-start gap-x-8 pt-3">
        <DrawnPhone size="small" camera="dot">
          <MembershipScreen />
        </DrawnPhone>
        <DrawnNote
          label={membershipTexts.noteLabel}
          text={membershipTexts.noteText}
          variant="pinned"
          pinSide="left"
          pinLineClassName="top-7 w-8"
          className="mt-52 w-52"
        />
      </div>
    </DrawnFrame>
  );
}
