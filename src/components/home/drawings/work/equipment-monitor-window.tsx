import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnLineChart, type DrawnLineChartSeries } from '@/components/drawn/drawn-line-chart';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const equipmentMonitorTexts = {
  ariaLabel: '예시 화면: 매장 설비 온도와 이상 알림',
  windowTitle: '설비 상태',
  limitLabel: '기준',
  freezer: '2호점 냉동고',
} as const;

/** `normal`: within the limit (`status-ok`); `over`: past the limit, someone was told (`brand`). */
type EquipmentState = 'normal' | 'over';

type EquipmentRow = {
  name: string;
  state: EquipmentState;
  stateText: string;
  /** What the system did about it, on a second line. */
  action?: string;
};

const equipment: readonly EquipmentRow[] = [
  { name: '1호점 냉장고', state: 'normal', stateText: '정상' },
  { name: equipmentMonitorTexts.freezer, state: 'over', stateText: '기준 넘음', action: '담당자에게 알림 보냄' },
];

const stateClasses: Record<EquipmentState, string> = {
  normal: 'bg-status-ok-pale text-status-ok',
  over: 'bg-brand-50 text-brand',
};

/**
 * The limit sits at two thirds of the chart height, so its label can be placed with the `top-1/3` token;
 * the temperature runs under it, then climbs across it at the end. Heights only, no figures are shown.
 */
const limitValue = 2 / 3;

const temperatureSeries: readonly DrawnLineChartSeries[] = [
  { values: [0.36, 0.42, 0.34, 0.4, 0.37, 0.45, 0.41, 0.58, 0.8, 0.86], tone: 'brand', area: true },
  { values: [limitValue, limitValue], tone: 'brand-300', dashed: true },
];

/** The temperature of the freezer that crossed its limit, with the dashed limit line named at its left end. */
function TemperatureChart() {
  return (
    <div className="px-4 pt-4">
      <p className="text-drawn-sm font-semibold">{equipmentMonitorTexts.freezer}</p>
      <div className="relative mt-2">
        <DrawnLineChart series={temperatureSeries} gridLines={2} chartClassName="h-22" />
        <span className="absolute left-0 top-1/3 -translate-y-full pb-0.5 text-drawn-xs font-medium text-muted">
          {equipmentMonitorTexts.limitLabel}
        </span>
      </div>
    </div>
  );
}

/** One piece of equipment: its name and state, and for the one past its limit the alert that went out. */
function EquipmentStatusRow({ row }: { row: EquipmentRow }) {
  return (
    <li className="border-t border-rule-soft py-2.5 first:border-t-0">
      <div className="flex items-center justify-between gap-3">
        <p className="whitespace-nowrap font-semibold">{row.name}</p>
        <span
          className={classNames(
            'flex h-6 shrink-0 items-center whitespace-nowrap rounded-sm px-2 text-drawn-xs font-semibold',
            stateClasses[row.state],
          )}
        >
          {row.stateText}
        </span>
      </div>
      {row.action ? (
        <p className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-drawn-sm text-muted">
          <DrawnIcon name="bell" className="h-3.5 w-3.5 shrink-0 text-brand" />
          {row.action}
        </p>
      ) : null}
    </li>
  );
}

/** Drawn equipment monitor: one freezer's temperature crossing its limit, and the state of two stores' equipment. */
export function EquipmentMonitorWindow() {
  return (
    <DrawnFrame label={equipmentMonitorTexts.ariaLabel}>
      <DrawnWindow title={equipmentMonitorTexts.windowTitle} className="h-75">
        <TemperatureChart />
        <ul className="mx-4 mt-3 border-t border-rule">
          {equipment.map((row) => (
            <EquipmentStatusRow key={row.name} row={row} />
          ))}
        </ul>
      </DrawnWindow>
    </DrawnFrame>
  );
}
