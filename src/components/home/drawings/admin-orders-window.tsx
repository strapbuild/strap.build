import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import type { DrawnNavigationItem } from '@/components/drawn/drawn-navigation-item';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const ariaLabel = '예시 화면: 주문과 재고를 한 화면에서 보는 관리자 페이지';
const windowTitle = '관리자 페이지';

const navigation: readonly DrawnNavigationItem[] = [
  { label: '대시보드', icon: 'dashboard' },
  { label: '예약', icon: 'calendar' },
  { label: '주문', icon: 'bag', current: true },
  { label: '고객', icon: 'users', desktopOnly: true },
  { label: '재고', icon: 'box', desktopOnly: true },
];

type OrderTab = { label: string; current?: boolean; desktopOnly?: boolean };

const tabs: readonly OrderTab[] = [
  { label: '전체', current: true },
  { label: '접수' },
  { label: '준비 중', desktopOnly: true },
  { label: '보냄' },
];

const searchPlaceholder = '주문 번호나 고객 이름';

const tableHeads = { orderNumber: '주문 번호', product: '상품', stock: '재고', status: '상태' } as const;

type OrderStatusTone = 'waiting' | 'done';

type OrderRow = {
  orderNumber: string;
  product: string;
  stock: string;
  /** The stock figure is short and stands out. */
  stockLow?: boolean;
  status: string;
  statusTone: OrderStatusTone;
};

const rows: readonly OrderRow[] = [
  { orderNumber: 'A-1042', product: '원두 1kg', stock: '12', status: '접수', statusTone: 'waiting' },
  { orderNumber: 'A-1041', product: '드립백 세트', stock: '3, 부족', stockLow: true, status: '준비 중', statusTone: 'waiting' },
  { orderNumber: 'A-1040', product: '머그컵', stock: '8', status: '보냄', statusTone: 'done' },
];

const statusToneClasses: Record<OrderStatusTone, string> = {
  waiting: 'text-brand',
  done: 'text-muted',
};

const headCellClasses = 'whitespace-nowrap px-2 pb-2 text-left text-drawn-xs font-medium text-muted first:pl-0 last:pr-0';
const bodyCellClasses = 'whitespace-nowrap border-t border-rule-soft px-2 py-2.5 first:pl-0 last:pr-0';
const stockColumnClasses = 'hidden md:table-cell';

function OrderTabs() {
  return (
    <ul className="flex gap-1.5">
      {tabs.map((tab) => (
        <li
          key={tab.label}
          className={classNames(
            'flex h-8 items-center whitespace-nowrap rounded-sm px-3 text-drawn-xs font-semibold',
            tab.current ? 'bg-brand-50 text-brand' : 'bg-ground-pale text-muted',
            tab.desktopOnly && 'hidden md:flex',
          )}
        >
          {tab.label}
        </li>
      ))}
    </ul>
  );
}

function OrderSearch() {
  return (
    <span className="flex h-9 w-full items-center gap-2 rounded-sm border border-rule-strong px-2.5 text-drawn-sm text-field-placeholder md:w-52">
      <DrawnIcon name="search" className="h-4 w-4 shrink-0" />
      <span className="truncate">{searchPlaceholder}</span>
    </span>
  );
}

function OrderTable() {
  return (
    <table className="w-full text-drawn-sm">
      <thead>
        <tr>
          <th className={headCellClasses}>{tableHeads.orderNumber}</th>
          <th className={headCellClasses}>{tableHeads.product}</th>
          <th className={classNames(headCellClasses, stockColumnClasses)}>{tableHeads.stock}</th>
          <th className={headCellClasses}>{tableHeads.status}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.orderNumber}>
            <td className={classNames(bodyCellClasses, 'font-medium tabular-nums')}>{row.orderNumber}</td>
            <td className={bodyCellClasses}>{row.product}</td>
            <td className={classNames(bodyCellClasses, stockColumnClasses, 'tabular-nums', row.stockLow && 'font-semibold')}>
              {row.stock}
            </td>
            <td className={classNames(bodyCellClasses, 'font-semibold', statusToneClasses[row.statusTone])}>{row.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Drawn admin page: orders with their stock on one screen, side navigation on desktop, top navigation on phone. */
export function AdminOrdersWindow() {
  return (
    <DrawnFrame label={ariaLabel}>
      <DrawnWindow title={windowTitle} navigation={navigation}>
        <div className="flex flex-col gap-4 p-4 md:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <OrderTabs />
            <OrderSearch />
          </div>
          <OrderTable />
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
