import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnLineChart, type DrawnLineChartSeries } from '@/components/drawn/drawn-line-chart';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const dashboardTexts = {
  ariaLabel: '예시 화면: 주문 추이 대시보드와 자동 실행 설정',
  windowTitle: '대시보드',
  chartTitle: '이번 주 주문',
  periods: ['주', '월'],
  currentPeriod: '주',
  days: ['월', '화', '수', '목', '금', '토', '일'],
  automationTitle: '재고 부족 품목을 메일로 보내기',
  automationSchedule: '매일 아침 자동 실행',
} as const;

/** Orders across the week, rising toward the weekend; heights only, no figures are shown. */
const weeklyOrders: readonly DrawnLineChartSeries[] = [{ values: [0.22, 0.38, 0.31, 0.5, 0.46, 0.68, 0.8], tone: 'brand', area: true }];

type DashboardSegmentProps = {
  options: readonly string[];
  current: string;
};

/** A drawn two-way switch between periods; the current one is raised on a white chip. */
function DashboardSegment({ options, current }: DashboardSegmentProps) {
  return (
    <div className="flex shrink-0 rounded-sm bg-drawn-fill p-0.5 text-drawn-xs">
      {options.map((option) => (
        <span
          key={option}
          className={
            option === current ? 'rounded-sm bg-ground px-2.5 py-0.5 font-semibold text-ink' : 'px-2.5 py-0.5 font-medium text-muted'
          }
        >
          {option}
        </span>
      ))}
    </div>
  );
}

/** A drawn switch in its on position. */
function DashboardToggle() {
  return (
    <span className="relative block h-5 w-9 shrink-0 rounded-full bg-brand">
      <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-ground" />
    </span>
  );
}

/** Drawn dashboard: this week's orders as a line chart and one automation switched on. Fills its container at every width. */
export function DashboardWindow() {
  return (
    <DrawnFrame label={dashboardTexts.ariaLabel}>
      <DrawnWindow title={dashboardTexts.windowTitle}>
        <div className="px-4 pt-4 md:px-5 md:pt-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-drawn-title">{dashboardTexts.chartTitle}</p>
            <DashboardSegment options={dashboardTexts.periods} current={dashboardTexts.currentPeriod} />
          </div>
          <DrawnLineChart series={weeklyOrders} labels={dashboardTexts.days} chartClassName="h-24 md:h-36" className="mt-4" />
          <div className="mt-4 flex items-center gap-3 border-t border-rule-soft py-3.5">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{dashboardTexts.automationTitle}</p>
              <p className="text-drawn-sm text-muted">{dashboardTexts.automationSchedule}</p>
            </div>
            <DashboardToggle />
          </div>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
