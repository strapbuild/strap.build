import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnWindow } from '@/components/drawn/drawn-window';
import { DrawnButton, DrawnRadio, type DrawnStep, DrawnStepList } from './drawn-controls';

const ariaLabel = '예시 화면: 가입, 예약, 결제를 하는 웹 서비스';
const windowTitle = '웹 서비스';

const steps: readonly DrawnStep[] = [
  { number: '1', label: '가입', state: 'done' },
  { number: '2', label: '예약', state: 'done' },
  { number: '3', label: '결제', state: 'current' },
];

const paymentHeading = '결제 수단';

type PaymentOption = { label: string; sub?: string; selected?: boolean };

const paymentOptions: readonly PaymentOption[] = [
  { label: '카드 결제', sub: '모든 카드', selected: true },
  { label: '계좌 이체' },
  { label: '간편 결제' },
];

const bookingSummary = '공간 A, 4인, 토요일 오후 2:00, 2시간';
const payButtonLabel = '결제하고 예약하기';

function PaymentOptionRow({ option }: { option: PaymentOption }) {
  return (
    <li
      className={classNames(
        'flex h-12 items-center gap-3 rounded-sm border px-3.5 font-semibold',
        option.selected ? 'border-brand bg-brand-50' : 'border-rule-strong',
      )}
    >
      <DrawnRadio selected={Boolean(option.selected)} />
      <span className="whitespace-nowrap">{option.label}</span>
      {option.sub ? <span className="ml-auto whitespace-nowrap text-drawn-sm font-medium text-brand-dark">{option.sub}</span> : null}
    </li>
  );
}

/** Drawn web service at its payment step: sign-up and booking done, a payment method chosen, the booking summed up above the pay button. */
export function WebBookingWindow() {
  return (
    <DrawnFrame label={ariaLabel}>
      <DrawnWindow title={windowTitle}>
        <DrawnStepList steps={steps} className="border-b border-rule-soft px-4 py-3.5 md:px-5" />
        <div className="flex flex-col gap-2.5 p-4 md:p-5">
          <p className="mb-1 text-drawn-sm font-semibold">{paymentHeading}</p>
          <ul className="flex flex-col gap-2.5">
            {paymentOptions.map((option) => (
              <PaymentOptionRow key={option.label} option={option} />
            ))}
          </ul>
          <p className="mt-1.5 border-b border-dashed border-rule-strong pb-3 text-drawn-sm font-medium text-ink-soft">{bookingSummary}</p>
          <DrawnButton label={payButtonLabel} className="mt-1.5 w-full" />
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
