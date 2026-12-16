import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const repairPeriodLabel = '예시 화면: 납품 후 1년 무상 하자보수 기간과 고친 오류';
const repairPeriodTitle = '하자보수 기간';
const startLabel = '납품';
const endLabel = '1년';
const issueText = '예약 확정 문자가 두 번 갑니다';
const issueNote = '오류 수정, 무상';
const issueStatus = '고침';

const monthCount = 12;
/** Months of the period already passed, drawn filled. */
const passedMonthCount = 4;
const monthIndexes: readonly number[] = Array.from({ length: monthCount }, (_, index) => index);

/** A drawn one-year repair period after delivery, with one error that was fixed free of charge. */
export function RepairPeriodDrawing({ className }: { className?: string }) {
  return (
    <DrawnFrame label={repairPeriodLabel} className={className}>
      <DrawnWindow title={repairPeriodTitle}>
        <div className="p-4 md:p-5">
          <div className="grid grid-cols-6 gap-1 md:grid-cols-12">
            {monthIndexes.map((index) => (
              <span key={index} className={`h-6 rounded-sm ${index < passedMonthCount ? 'bg-brand-200' : 'bg-drawn-fill'}`} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-drawn-xs text-muted">
            <span>{startLabel}</span>
            <span>{endLabel}</span>
          </div>
          <div className="mt-4 flex items-start gap-3 border-t border-rule-soft pt-4">
            <div className="min-w-0 flex-1">
              <p>{issueText}</p>
              <p className="mt-0.5 text-drawn-sm text-muted">{issueNote}</p>
            </div>
            <span className="shrink-0 rounded-sm bg-status-ok-pale px-2 py-0.5 text-drawn-xs font-semibold text-status-ok">
              {issueStatus}
            </span>
          </div>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
