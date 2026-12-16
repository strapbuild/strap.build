import { Fragment } from 'react';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnPhone } from '@/components/drawn/drawn-phone';
import type { DrawnPhoneTab } from '@/components/drawn/drawn-phone-tab-bar';

const ariaLabel = '예시 화면: 확정된 예약을 보는 앱 화면';
const screenTitle = '내 예약';
const bookingStatus = '예약 확정';
const bookingPlace = '공간 A, 4인';
const bookingTime = '토요일 오후 2:00~4:00';
const bookingSteps: readonly string[] = ['요청', '확인', '확정'];
const tabs: readonly DrawnPhoneTab[] = [
  { label: '홈', icon: 'home' },
  { label: '예약', icon: 'calendar', current: true },
  { label: '알림', icon: 'bell' },
  { label: '내 정보', icon: 'user' },
];

/** Three done steps joined by lines; each dot carries a check. */
function BookingStepTracker() {
  return (
    <div className="mt-3 flex items-start">
      {bookingSteps.map((step, index) => (
        <Fragment key={step}>
          {index > 0 ? <span className="mx-1 mt-2.5 h-0.5 flex-1 -translate-y-px bg-brand" /> : null}
          <span className="flex flex-col items-center gap-1 text-drawn-xs font-medium text-ink">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand">
              <DrawnIcon name="check" className="h-3 w-3 text-on-brand" />
            </span>
            {step}
          </span>
        </Fragment>
      ))}
    </div>
  );
}

function BookingCard() {
  return (
    <div className="mt-3 rounded-sm border border-rule p-3">
      <span className="inline-block rounded-sm bg-brand-50 px-2 py-0.5 text-drawn-xs font-semibold text-brand">{bookingStatus}</span>
      <p className="mt-2 text-drawn-base font-semibold">{bookingPlace}</p>
      <p className="text-drawn-sm text-muted">{bookingTime}</p>
      <BookingStepTracker />
    </div>
  );
}

export type OpeningPhoneDrawingProps = {
  /** Size and placement classes for the drawing as a whole. */
  className?: string;
};

/** A small drawn phone showing one confirmed booking and its three done steps. */
export function OpeningPhoneDrawing({ className }: OpeningPhoneDrawingProps) {
  return (
    <DrawnFrame label={ariaLabel} className={className}>
      <DrawnPhone size="small" camera="dot" tabs={tabs} className="md:shadow-lift">
        <div className="px-4 pt-1">
          <p className="text-drawn-heading">{screenTitle}</p>
          <BookingCard />
        </div>
      </DrawnPhone>
    </DrawnFrame>
  );
}
