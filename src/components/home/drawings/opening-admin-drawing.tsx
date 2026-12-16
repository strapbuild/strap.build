import { DrawnFrame } from '@/components/drawn/drawn-frame';
import type { DrawnNavigationItem } from '@/components/drawn/drawn-navigation-item';
import { DrawnWindow } from '@/components/drawn/drawn-window';
import { classNames } from '@/components/class-names';

const ariaLabel = '예시 화면: 요일별 예약을 보는 관리자 페이지';
const windowTitle = '관리자 페이지';
const navigation: readonly DrawnNavigationItem[] = [{ label: '대시보드', current: true }, { label: '예약' }, { label: '주문' }];
const chartTitle = '요일별 예약';
const periodOptions: readonly { label: string; current?: boolean }[] = [{ label: '오늘' }, { label: '이번 주', current: true }];

type WeekdayBar = { label: string; heightClassName: string; today?: boolean };

/** One bar per weekday; heights are fractions of the chart box. */
const weekdayBars: readonly WeekdayBar[] = [
  { label: '월', heightClassName: 'h-1/2' },
  { label: '화', heightClassName: 'h-3/5' },
  { label: '수', heightClassName: 'h-2/5' },
  { label: '목', heightClassName: 'h-2/3' },
  { label: '금', heightClassName: 'h-4/5' },
  { label: '토', heightClassName: 'h-full', today: true },
  { label: '일', heightClassName: 'h-3/4' },
];

function PeriodSegment() {
  return (
    <span className="flex shrink-0 rounded-sm bg-drawn-fill p-0.5 text-drawn-xs">
      {periodOptions.map((option) => (
        <span
          key={option.label}
          className={classNames(
            'whitespace-nowrap rounded-sm px-2.5 py-0.5',
            option.current ? 'bg-ground font-semibold text-ink' : 'text-muted',
          )}
        >
          {option.label}
        </span>
      ))}
    </span>
  );
}

function WeekdayBarChart() {
  return (
    <div className="mt-4">
      <div className="grid h-28 grid-cols-7 items-end gap-2">
        {weekdayBars.map((bar) => (
          <span key={bar.label} className={classNames('block w-full', bar.heightClassName, bar.today ? 'bg-brand' : 'bg-brand-200')} />
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-7 gap-2 text-center text-drawn-xs text-muted">
        {weekdayBars.map((bar) => (
          <span key={bar.label}>{bar.label}</span>
        ))}
      </div>
    </div>
  );
}

export type OpeningAdminDrawingProps = {
  /** Size and placement classes for the drawing as a whole. */
  className?: string;
};

/** A drawn admin page in its phone layout: weekday bookings as a bar chart with today's bar in brand. */
export function OpeningAdminDrawing({ className }: OpeningAdminDrawingProps) {
  return (
    <DrawnFrame label={ariaLabel} className={className}>
      <DrawnWindow title={windowTitle} layout="phone" navigation={navigation} className="md:shadow-lift">
        <div className="p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-drawn-title">{chartTitle}</span>
            <PeriodSegment />
          </div>
          <WeekdayBarChart />
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
