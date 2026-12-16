import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnWindow } from '@/components/drawn/drawn-window';
import { DrawnButton } from '../drawn-controls';

const shippingBoardTexts = {
  ariaLabel: '예시 화면: 주문부터 출고까지 이어지는 관리 화면',
  windowTitle: '출고 관리',
  boardTitle: '오늘 들어온 주문',
  printButton: '송장 출력',
} as const;

type ShippingCardState = 'open' | 'short' | 'sent';

type ShippingCard = {
  orderNumber: string;
  product: string;
  state: ShippingCardState;
  /** A line under the product, for a card that needs one. */
  note?: string;
};

type ShippingLane = {
  title: string;
  cards: readonly ShippingCard[];
};

const shippingLanes: readonly ShippingLane[] = [
  {
    title: '주문',
    cards: [
      { orderNumber: 'A-1042', product: '원두 1kg', state: 'short', note: '재고 3, 부족' },
      { orderNumber: 'A-1043', product: '머그컵', state: 'open' },
    ],
  },
  {
    title: '포장',
    cards: [
      { orderNumber: 'A-1040', product: '드립백', state: 'open' },
      { orderNumber: 'A-1041', product: '원두 1kg', state: 'open' },
    ],
  },
  {
    title: '출고',
    cards: [{ orderNumber: 'A-1039', product: '머그컵', state: 'sent', note: '보냄' }],
  },
];

const cardClasses: Record<ShippingCardState, string> = {
  open: 'border-rule bg-ground',
  short: 'border-brand bg-ground',
  sent: 'border-rule bg-ground',
};

const noteClasses: Record<ShippingCardState, string> = {
  open: 'text-muted',
  short: 'bg-brand-50 font-semibold text-brand',
  sent: 'font-semibold text-muted',
};

/** One order on the board: number, product, and for some a stock or sent line. */
function ShippingOrderCard({ card }: { card: ShippingCard }) {
  return (
    <li className={classNames('overflow-hidden rounded-sm border', cardClasses[card.state])}>
      <div className="px-2 py-1.5">
        <p className="text-drawn-xs font-medium tabular-nums text-muted">{card.orderNumber}</p>
        <p className="whitespace-nowrap font-semibold">{card.product}</p>
      </div>
      {card.note ? (
        <p
          className={classNames(
            'flex items-center gap-1 whitespace-nowrap px-2 py-1 text-drawn-xs tabular-nums',
            card.state === 'short' ? '' : 'border-t border-rule-soft',
            noteClasses[card.state],
          )}
        >
          {card.state === 'short' ? <DrawnIcon name="box" className="h-3.5 w-3.5 shrink-0" /> : null}
          {card.state === 'sent' ? <DrawnIcon name="check" className="h-3.5 w-3.5 shrink-0" /> : null}
          {card.note}
        </p>
      ) : null}
    </li>
  );
}

/** One column of the board: its stage name over the orders in that stage. */
function ShippingLaneColumn({ lane }: { lane: ShippingLane }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p className="px-0.5 text-drawn-sm font-semibold">{lane.title}</p>
      <ul className="flex flex-col gap-1.5">
        {lane.cards.map((card) => (
          <ShippingOrderCard key={card.orderNumber} card={card} />
        ))}
      </ul>
    </div>
  );
}

/** Drawn order board: orders move from order to packing to shipped, one order held back by low stock. */
export function ShippingBoardWindow() {
  return (
    <DrawnFrame label={shippingBoardTexts.ariaLabel} className="h-full">
      <DrawnWindow title={shippingBoardTexts.windowTitle} layout="phone" className="h-full">
        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
          <p className="whitespace-nowrap font-semibold">{shippingBoardTexts.boardTitle}</p>
          <DrawnButton label={shippingBoardTexts.printButton} tone="outline" size="small" />
        </div>
        <div className="grid min-h-75 grid-cols-3 gap-1.5 border-t border-rule-soft bg-ground-pale px-2.5 pt-2.5">
          {shippingLanes.map((lane) => (
            <ShippingLaneColumn key={lane.title} lane={lane} />
          ))}
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
