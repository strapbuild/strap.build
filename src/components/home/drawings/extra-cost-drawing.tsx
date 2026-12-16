import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const extraCostLabel = '예시 화면: 금액을 먼저 알리고 동의를 받는 추가 요청';
const extraCostTitle = '기능 추가 요청';
const requestKindLabel = '목록에 없는 기능';
const requestText = '예약 알림을 앱 알림으로도 받기';
const discussAgainButton = '다시 의논';
const agreeButton = '동의하기';

type StepState = 'done' | 'current' | 'upcoming';

type RequestStep = {
  label: string;
  state: StepState;
};

const requestSteps: readonly RequestStep[] = [
  { label: '요청', state: 'done' },
  { label: '금액 안내', state: 'done' },
  { label: '동의', state: 'current' },
  { label: '작업 시작', state: 'upcoming' },
];

const stepDotClasses: Record<StepState, string> = {
  done: 'bg-brand',
  current: 'bg-ground ring-2 ring-brand',
  upcoming: 'bg-drawn-off',
};

const stepLabelClasses: Record<StepState, string> = {
  done: 'text-ink',
  current: 'font-semibold text-ink',
  upcoming: 'text-muted',
};

/** One step of the request: a round dot, then its label beside it on phone and under it from `md`. */
function StepDot({ step }: { step: RequestStep }) {
  return (
    <li className="flex items-center gap-2 md:flex-col md:gap-2">
      <span className={`h-3 w-3 shrink-0 rounded-full ${stepDotClasses[step.state]}`} />
      <span className={`text-drawn-xs ${stepLabelClasses[step.state]}`}>{step.label}</span>
    </li>
  );
}

type DrawnButtonTone = 'outline' | 'filled';

const drawnButtonClasses: Record<DrawnButtonTone, string> = {
  outline: 'border border-rule bg-ground text-ink',
  filled: 'bg-brand text-on-brand',
};

/** A drawn, non-interactive button. */
function DrawnButton({ label, tone }: { label: string; tone: DrawnButtonTone }) {
  return (
    <span className={`flex h-9 flex-1 items-center justify-center rounded-sm text-drawn-sm font-semibold ${drawnButtonClasses[tone]}`}>
      {label}
    </span>
  );
}

/** A drawn request for a feature outside the agreed list: the amount is told first, then work waits for agreement. */
export function ExtraCostDrawing({ className }: { className?: string }) {
  return (
    <DrawnFrame label={extraCostLabel} className={className}>
      <DrawnWindow title={extraCostTitle}>
        <div className="p-4 md:p-5">
          <div className="border-b border-rule-soft pb-4">
            <p className="text-drawn-xs text-muted">{requestKindLabel}</p>
            <p className="mt-1 font-semibold">{requestText}</p>
          </div>
          <ol className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 md:grid-cols-4">
            {requestSteps.map((step) => (
              <StepDot key={step.label} step={step} />
            ))}
          </ol>
          <div className="mt-5 flex gap-2">
            <DrawnButton label={discussAgainButton} tone="outline" />
            <DrawnButton label={agreeButton} tone="filled" />
          </div>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
