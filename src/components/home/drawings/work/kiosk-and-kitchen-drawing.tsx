import type { ReactElement } from 'react';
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

type KioskMenuPicture = 'cup' | 'latte' | 'sandwich' | 'cookie';

type KioskMenuItem = { name: string; picture: KioskMenuPicture; selected?: boolean };

const kioskMenu: readonly KioskMenuItem[] = [
  { name: '아메리카노', picture: 'cup', selected: true },
  { name: '라떼', picture: 'latte' },
  { name: '샌드위치', picture: 'sandwich', selected: true },
  { name: '쿠키', picture: 'cookie' },
];

/** Flat drawn menu pictures in a 48 by 40 box, filled with drawing colours only; no text inside. */
const kioskMenuPictures: Record<KioskMenuPicture, ReactElement> = {
  cup: (
    <>
      <rect x="9" y="33" width="28" height="3" rx="1.5" className="fill-drawn-off" />
      <path d="M31 16h3a5 5 0 0 1 0 10h-3" className="fill-none stroke-brand-300" strokeWidth={3} />
      <path d="M13 12h18v14a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6z" className="fill-brand-300" />
      <rect x="13" y="12" width="18" height="3" className="fill-brand" />
    </>
  ),
  latte: (
    <>
      <path d="M16 4h16l-2 32H18z" className="fill-ground stroke-brand-300" strokeWidth={1.5} />
      <path d="M16.9 17h14.2l-1.1 19H18z" className="fill-brand-200" />
      <path d="M16.6 13h14.8l-0.3 4H16.9z" className="fill-brand-100" />
    </>
  ),
  sandwich: (
    <>
      <path d="M8 20a7 7 0 0 1 7-7h18a7 7 0 0 1 7 7v1H8z" className="fill-brand-300" />
      <path d="M6 21h36v2.5l-4.5 2-4.5-2-4.5 2-4.5-2-4.5 2-4.5-2-4.5 2-4.5-2z" className="fill-brand-200" />
      <rect x="8" y="25" width="32" height="3" rx="1.5" className="fill-brand" />
      <rect x="8" y="29" width="32" height="6" rx="3" className="fill-brand-300" />
    </>
  ),
  cookie: (
    <>
      <circle cx="24" cy="21" r="14" className="fill-brand-200" />
      <circle cx="19" cy="15" r="2.2" className="fill-brand" />
      <circle cx="29" cy="18" r="2" className="fill-brand" />
      <circle cx="20" cy="26" r="2" className="fill-brand" />
      <circle cx="29" cy="28" r="1.8" className="fill-brand" />
    </>
  ),
};

type KitchenLine = { name: string; quantity: string };

const kitchenLines: readonly KitchenLine[] = [
  { name: '아메리카노', quantity: '2' },
  { name: '샌드위치', quantity: '1' },
];

/** One menu tile: a drawn picture over the name; a chosen one is outlined in brand with a check. */
function KioskMenuTile({ item }: { item: KioskMenuItem }) {
  return (
    <li
      className={classNames(
        'relative flex flex-col gap-1.5 rounded-sm border p-1.5',
        item.selected ? 'border-brand bg-brand-50' : 'border-rule bg-ground',
      )}
    >
      <span className={classNames('flex h-11 items-center justify-center rounded-sm', item.selected ? 'bg-ground' : 'bg-drawn-fill')}>
        <svg aria-hidden="true" viewBox="0 0 48 40" className="h-10 w-12">
          {kioskMenuPictures[item.picture]}
        </svg>
      </span>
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

/** Drawn self-order kiosk with two items chosen, beside the kitchen screen where the paid order appears. */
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
