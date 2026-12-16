import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const subscriptionBillingTexts = {
  ariaLabel: '예시 화면: 구독 결제와 정산 관리 화면',
  windowTitle: '구독 관리',
  heads: { customer: '이용 업체', plan: '요금제', payment: '결제' },
  settlementLabel: '이번 달 정산',
  settlementStatus: '확인 대기',
} as const;

/** `paid`: the payment went through (`status-ok`); `unpaid`: it failed and waits for the retry (`brand`). */
type PaymentState = 'paid' | 'unpaid';

type SubscriptionRow = {
  customer: string;
  plan: string;
  payment: PaymentState;
  /** A second line under the payment state, for what happens next. */
  paymentNote?: string;
};

const rows: readonly SubscriptionRow[] = [
  { customer: '○○학원', plan: '기본', payment: 'paid' },
  { customer: '○○상사', plan: '기업', payment: 'unpaid', paymentNote: '내일 다시 결제' },
  { customer: '○○스튜디오', plan: '기본', payment: 'paid' },
];

const paymentTexts: Record<PaymentState, string> = {
  paid: '완료',
  unpaid: '미납',
};

const paymentClasses: Record<PaymentState, string> = {
  paid: 'text-status-ok',
  unpaid: 'text-brand',
};

const headCellClasses = 'whitespace-nowrap px-2 pb-2 pt-4 text-left text-drawn-xs font-medium text-muted first:pl-4 last:pr-4';
const bodyCellClasses = 'whitespace-nowrap border-t border-rule-soft px-2 align-top first:pl-4 last:pr-4';

/** The plan name as a quiet tag. */
function PlanTag({ plan }: { plan: string }) {
  return (
    <span className="inline-flex h-6 items-center rounded-sm bg-ground-pale px-2 text-drawn-xs font-semibold text-ink-soft">{plan}</span>
  );
}

/** The table of subscribers, their plan and how this month's payment went; the unpaid row is tinted. */
function SubscriptionTable() {
  const heads = subscriptionBillingTexts.heads;
  return (
    <table className="w-full text-drawn-sm">
      <thead>
        <tr>
          <th className={headCellClasses}>{heads.customer}</th>
          <th className={headCellClasses}>{heads.plan}</th>
          <th className={headCellClasses}>{heads.payment}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.customer} className={row.paymentNote ? 'bg-brand-50' : undefined}>
            <td className={classNames(bodyCellClasses, 'py-3.5 font-semibold')}>{row.customer}</td>
            <td className={classNames(bodyCellClasses, 'py-3')}>
              <PlanTag plan={row.plan} />
            </td>
            <td className={classNames(bodyCellClasses, 'py-3.5')}>
              <p className={classNames('font-semibold', paymentClasses[row.payment])}>{paymentTexts[row.payment]}</p>
              {row.paymentNote ? <p className="mt-0.5 text-drawn-xs text-ink">{row.paymentNote}</p> : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Drawn subscription admin: who is on which plan, whose payment failed and will be retried, and this month's settlement waiting for a check. */
export function SubscriptionBillingWindow() {
  return (
    <DrawnFrame label={subscriptionBillingTexts.ariaLabel}>
      <DrawnWindow title={subscriptionBillingTexts.windowTitle} className="h-75">
        <SubscriptionTable />
        <div className="mx-4 flex items-center justify-between gap-3 border-t border-dashed border-rule-strong py-3.5">
          <p className="whitespace-nowrap font-semibold">{subscriptionBillingTexts.settlementLabel}</p>
          <p className="whitespace-nowrap text-drawn-sm font-semibold text-brand">{subscriptionBillingTexts.settlementStatus}</p>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
