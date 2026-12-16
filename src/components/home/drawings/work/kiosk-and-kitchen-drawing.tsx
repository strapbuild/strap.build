import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { ExampleLabel } from '@/components/drawn/example-label';
import { DrawnButton } from '../drawn-controls';

const kioskTexts = {
  ariaLabel: '예시 화면: 무인 주문 키오스크와 주방 화면',
  kioskTitle: '메뉴를 골라 주세요',
  payButton: '결제하기',
  kitchenTitle: '주방 화면',
  orderNumber: '주문 12',
  orderStatus: '준비 중',
} as const;

type KioskMenuItem = { name: string; selected?: boolean };

const kioskMenu: readonly KioskMenuItem[] = [
  { name: '아메리카노', selected: true },
  { name: '라떼' },
  { name: '샌드위치' },
  { name: '쿠키' },
];

type KitchenLine = { name: string; quantity: string };

const kitchenLines: readonly KitchenLine[] = [
  { name: '아메리카노', quantity: '2' },
  { name: '샌드위치', quantity: '1' },
];

/** One menu tile: a plain picture block over the name; the chosen one is outlined in brand with a check. */
function KioskMenuTile({ item }: { item: KioskMenuItem }) {
  return (
    <li
      className={classNames(
        'relative flex flex-col gap-1.5 rounded-sm border p-1.5',
        item.selected ? 'border-brand bg-brand-50' : 'border-rule bg-ground',
      )}
    >
      <span className={classNames('block h-11 rounded-sm', item.selected ? 'bg-brand-100' : 'bg-drawn-fill')} />
      <span className="whitespace-nowrap text-center text-drawn-xs font-semibold">{item.name}</span>
      {item.selected ? (
        <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-on-brand">
          <DrawnIcon name="check" className="h-3.5 w-3.5" />
        </span>
      ) : null}
    </li>
  );
}

/** The standing kiosk: a `panel` bezel around the menu screen, its lower body below the slot's edge. */
function KioskScreen() {
  return (
    <div className="h-100 w-48 shrink-0 rounded-md border-9 border-panel bg-ground px-2.5 pt-2">
      <div className="flex items-center justify-between gap-2">
        <span className="whitespace-nowrap text-drawn-sm font-semibold">{kioskTexts.kioskTitle}</span>
        <ExampleLabel />
      </div>
      <ul className="mt-2.5 grid grid-cols-2 gap-1.5">
        {kioskMenu.map((item) => (
          <KioskMenuTile key={item.name} item={item} />
        ))}
      </ul>
      <DrawnButton label={kioskTexts.payButton} className="mt-2.5 w-full" />
    </div>
  );
}

/** The kitchen display: a dark screen holding the order the kiosk just sent. */
function KitchenScreen() {
  return (
    <div className="mt-12 min-w-0 max-w-64 flex-1 rounded-md bg-panel p-2">
      <div className="flex items-center justify-between gap-2 px-1 pb-2 pt-0.5">
        <span className="whitespace-nowrap text-drawn-xs font-semibold text-panel-text">{kioskTexts.kitchenTitle}</span>
      </div>
      <div className="rounded-sm bg-ground px-2.5 py-2">
        <p className="whitespace-nowrap font-semibold tabular-nums">{kioskTexts.orderNumber}</p>
        <ul className="mt-1.5 text-drawn-sm">
          {kitchenLines.map((line) => (
            <li key={line.name} className="flex justify-between gap-2 border-t border-rule-soft py-1">
              <span className="whitespace-nowrap">{line.name}</span>
              <span className="font-semibold tabular-nums">{line.quantity}</span>
            </li>
          ))}
        </ul>
        <p className="mt-1 w-fit whitespace-nowrap rounded-sm bg-brand-50 px-2 py-1 text-drawn-xs font-semibold text-brand">
          {kioskTexts.orderStatus}
        </p>
      </div>
    </div>
  );
}

/** Drawn self-order kiosk with one item chosen, beside the kitchen screen where the paid order appears. */
export function KioskAndKitchenDrawing() {
  return (
    <DrawnFrame label={kioskTexts.ariaLabel} className="h-full">
      <div className="flex items-start gap-3 pt-5">
        <KioskScreen />
        <KitchenScreen />
      </div>
    </DrawnFrame>
  );
}
