import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { ExampleLabel } from '@/components/drawn/example-label';

const receiptReadingTexts = {
  ariaLabel: '예시 화면: 영수증에서 읽어 입력한 값',
  fields: [
    { name: '날짜', value: '○월 ○일' },
    { name: '금액', value: '○○,○○○원' },
    { name: '상호', value: '○○문구' },
  ],
} as const;

/** One printed line of the receipt as bars; `marked` lines are the ones read into the fields. */
type ReceiptLine =
  { kind: 'text'; bars: readonly string[]; align?: 'center' | 'spread'; marked?: boolean } | { kind: 'rule' } | { kind: 'barcode' };

/** The receipt from top to bottom: shop name, address, date, items, total, barcode; bars only, nothing is legible. */
const receiptLines: readonly ReceiptLine[] = [
  { kind: 'text', bars: ['w-3/5'], align: 'center', marked: true },
  { kind: 'text', bars: ['w-4/5'], align: 'center' },
  { kind: 'text', bars: ['w-1/2'], marked: true },
  { kind: 'rule' },
  { kind: 'text', bars: ['w-2/5', 'w-1/5'], align: 'spread' },
  { kind: 'text', bars: ['w-1/3', 'w-1/5'], align: 'spread' },
  { kind: 'text', bars: ['w-1/2', 'w-1/4'], align: 'spread' },
  { kind: 'rule' },
  { kind: 'text', bars: ['w-1/4', 'w-1/3'], align: 'spread', marked: true },
  { kind: 'text', bars: ['w-1/3', 'w-1/5'], align: 'spread' },
  { kind: 'barcode' },
];

/** Stripe widths of the drawn barcode at the foot of the receipt. */
const barcodeStripes: readonly string[] = ['w-0.5', 'w-px', 'w-1', 'w-px', 'w-0.5', 'w-1', 'w-px', 'w-0.5', 'w-px', 'w-1', 'w-0.5', 'w-px'];

const lineAlignClasses = { center: 'justify-center', spread: 'justify-between' } as const;

/** The barcode printed at the foot of the receipt, as thin stripes. */
function ReceiptBarcode() {
  return (
    <div className="mt-4 flex h-7 justify-center gap-1">
      {barcodeStripes.map((width, index) => (
        <span key={index} className={`h-full bg-ink-soft ${width}`} />
      ))}
    </div>
  );
}

/** A printed line: plain bars, or one `brand` outlined band holding the bars when the line was read. */
function ReceiptTextLine({ line }: { line: Extract<ReceiptLine, { kind: 'text' }> }) {
  const bars = line.bars.map((width, index) => (
    <span key={index} className={`block h-1.5 rounded-sm ${line.marked ? 'bg-brand-300' : 'bg-drawn-fill'} ${width}`} />
  ));
  const layout = line.align ? lineAlignClasses[line.align] : '';
  return line.marked ? (
    <div className={`-mx-1.5 flex h-5 items-center gap-2 rounded-sm bg-brand-100 px-1.5 ring-1 ring-brand ${layout}`}>{bars}</div>
  ) : (
    <div className={`flex h-5 items-center gap-2 ${layout}`}>{bars}</div>
  );
}

/** The paper receipt at the left: bars for print, dashed rules between its parts, three lines marked as read. */
function ReceiptPaper() {
  return (
    <div className="flex w-2/5 shrink-0 flex-col justify-center rounded-sm border border-rule-strong bg-ground px-4 py-5">
      {receiptLines.map((line, index) => {
        if (line.kind === 'rule') return <span key={index} className="my-2 block border-t border-dashed border-rule-strong" />;
        if (line.kind === 'barcode') return <ReceiptBarcode key={index} />;
        return <ReceiptTextLine key={index} line={line} />;
      })}
    </div>
  );
}

/** The fields filled from the receipt, each value confirmed with a check. */
function ReadFields() {
  return (
    <div className="flex min-w-0 flex-1 flex-col rounded-sm border border-rule-strong bg-ground px-4 pb-4 pt-3">
      <ExampleLabel className="self-end" />
      <dl className="mt-1 flex flex-1 flex-col justify-between">
        {receiptReadingTexts.fields.map((field) => (
          <div key={field.name}>
            <dt className="text-drawn-xs font-medium text-muted">{field.name}</dt>
            <dd className="mt-1 flex h-10 items-center gap-2 rounded-sm border border-rule-strong px-3">
              <span className="min-w-0 flex-1 whitespace-nowrap font-semibold">{field.value}</span>
              <DrawnIcon name="check" className="h-4 w-4 shrink-0 text-status-ok" />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** A drawn paper receipt beside the date, amount and shop name read from it. Fills a 300 px tall slot at every width. */
export function ReceiptReadingDrawing() {
  return (
    <DrawnFrame label={receiptReadingTexts.ariaLabel}>
      <div className="flex h-75 gap-3 text-drawn-base text-ink">
        <ReceiptPaper />
        <ReadFields />
      </div>
    </DrawnFrame>
  );
}
