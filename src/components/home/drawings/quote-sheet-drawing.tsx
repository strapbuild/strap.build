import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnPaperSheet } from '@/components/drawn/drawn-paper-sheet';

const quoteSheetLabel = '예시 화면: 기능별로 항목을 나눈 견적서';
const quoteSheetTitle = '견적서';
const quoteSheetSubtitle = '기능별 항목';
const numberHead = '번호';
const featureHead = '기능';
const amountHead = '금액';
const sumLabel = '합계';

type QuoteSheetRow = {
  number: string;
  feature: string;
  /** Width of the empty bar that stands where the amount would be. */
  barWidth: string;
};

const quoteSheetRows: readonly QuoteSheetRow[] = [
  { number: '1', feature: '회원가입과 로그인', barWidth: 'w-3/5' },
  { number: '2', feature: '공간 목록과 검색', barWidth: 'w-4/5' },
  { number: '3', feature: '예약과 결제', barWidth: 'w-5/6' },
  { number: '4', feature: '예약 알림', barWidth: 'w-2/5' },
  { number: '5', feature: '관리자 페이지', barWidth: 'w-3/4' },
];

const headCell = 'px-2 py-3 text-left align-bottom text-drawn-xs font-normal text-muted';
const bodyCell = 'px-2 py-3 align-middle';
/** The number column exists only in the desktop layout. */
const numberColumn = 'hidden md:table-cell';

function AmountBar({ width }: { width: string }) {
  return <span className={`block h-3 rounded-sm bg-drawn-fill ${width}`} />;
}

/** A drawn quote sheet split by feature, with empty bars where amounts and the sum would be. */
export function QuoteSheetDrawing({ className }: { className?: string }) {
  return (
    <DrawnFrame label={quoteSheetLabel} className={className}>
      {/* The sheet fills its grid cell; the cap of a sheet standing alone is lifted from the first width where it could bind. */}
      <DrawnPaperSheet title={quoteSheetTitle} subtitle={quoteSheetSubtitle} className="sm:max-w-none">
        <table className="mt-1 w-full table-fixed border-collapse">
          <thead>
            <tr className="border-b border-rule-soft">
              <th scope="col" className={`${headCell} ${numberColumn} w-12`}>
                {numberHead}
              </th>
              <th scope="col" className={headCell}>
                {featureHead}
              </th>
              <th scope="col" className={`${headCell} w-2/5`}>
                {amountHead}
              </th>
            </tr>
          </thead>
          <tbody>
            {quoteSheetRows.map((row, index) => (
              // The last row leaves its bottom edge to the dashed rule above the sum.
              <tr key={row.number} className={index < quoteSheetRows.length - 1 ? 'border-b border-rule-soft' : undefined}>
                <td className={`${bodyCell} ${numberColumn} tabular-nums text-muted`}>{row.number}</td>
                <td className={bodyCell}>{row.feature}</td>
                <td className={bodyCell}>
                  <AmountBar width={row.barWidth} />
                </td>
              </tr>
            ))}
            <tr className="border-t border-dashed border-rule-strong">
              <td className={`${bodyCell} ${numberColumn}`} />
              <td className={`${bodyCell} font-semibold`}>{sumLabel}</td>
              <td className={bodyCell}>
                <AmountBar width="w-full" />
              </td>
            </tr>
          </tbody>
        </table>
      </DrawnPaperSheet>
    </DrawnFrame>
  );
}
