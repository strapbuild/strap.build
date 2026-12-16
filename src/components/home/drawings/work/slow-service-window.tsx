import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnWindow } from '@/components/drawn/drawn-window';

type SlowServiceCauseState = 'done' | 'current';

type SlowServiceCause = {
  label: string;
  state: SlowServiceCauseState;
};

type SlowServiceBar = {
  label: string;
  /** Bar length against the track; lengths only, no figures are shown. */
  width: string;
  fill: string;
};

const slowServiceTexts = {
  ariaLabel: '예시 화면: 느린 원인 목록과 고치기 전후 비교',
  windowTitle: '느린 원인 찾기',
  barsTitle: '화면이 열리는 시간',
} as const;

const slowServiceBars: readonly SlowServiceBar[] = [
  { label: '고치기 전', width: 'w-full', fill: 'bg-brand-200' },
  { label: '고친 뒤', width: 'w-1/4', fill: 'bg-brand' },
];

const slowServiceCauses: readonly SlowServiceCause[] = [
  { label: '겹치는 조회 정리', state: 'done' },
  { label: '큰 사진 줄이기', state: 'done' },
  { label: '서버 설정 확인', state: 'current' },
];

const causeMarkClasses: Record<SlowServiceCauseState, string> = {
  done: 'bg-status-ok-pale text-status-ok',
  current: 'bg-brand text-on-brand',
};

const causeLabelClasses: Record<SlowServiceCauseState, string> = {
  done: 'font-medium text-muted',
  current: 'font-semibold text-ink',
};

/** Opening time before and after the fixes as two bars on one scale, labelled at the left. */
function OpeningTimeBars() {
  return (
    <div className="px-4 pb-4 pt-3.5">
      <p className="text-drawn-sm font-semibold">{slowServiceTexts.barsTitle}</p>
      <dl className="mt-3 flex flex-col gap-2.5">
        {slowServiceBars.map((bar) => (
          <div key={bar.label} className="flex items-center gap-3">
            <dt className="w-14 shrink-0 whitespace-nowrap text-drawn-xs font-medium text-muted">{bar.label}</dt>
            <dd className="min-w-0 flex-1">
              <span className={classNames('block h-6 rounded-sm', bar.fill, bar.width)} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The causes in order of work: fixed ones checked and quiet, the one under way numbered and filled `brand`. */
function CauseCheckList() {
  return (
    <ol className="flex flex-col gap-1 border-t border-rule-soft px-4 py-3">
      {slowServiceCauses.map((cause, index) => (
        <li key={cause.label} className="flex h-9 items-center gap-2.5 text-drawn-sm">
          <span
            className={classNames(
              'flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full text-drawn-xs font-semibold',
              causeMarkClasses[cause.state],
            )}
          >
            {cause.state === 'done' ? <DrawnIcon name="check" className="h-3 w-3" /> : index + 1}
          </span>
          <span className={classNames('whitespace-nowrap', causeLabelClasses[cause.state])}>{cause.label}</span>
        </li>
      ))}
    </ol>
  );
}

/** Drawn diagnosis of a slow service: opening time before and after as bars, then the causes worked through. */
export function SlowServiceWindow() {
  return (
    <DrawnFrame label={slowServiceTexts.ariaLabel}>
      <DrawnWindow title={slowServiceTexts.windowTitle} className="h-75">
        <OpeningTimeBars />
        <CauseCheckList />
      </DrawnWindow>
    </DrawnFrame>
  );
}
