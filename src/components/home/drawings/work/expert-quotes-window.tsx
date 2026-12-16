import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import type { DrawnIconName } from '@/components/drawn/drawn-icon-names';
import { DrawnWindow } from '@/components/drawn/drawn-window';
import { DrawnButton } from '../drawn-controls';

const expertQuotesTexts = {
  ariaLabel: '예시 화면: 요청에 전문가들이 보낸 견적',
  windowTitle: '받은 견적',
  request: '사무실 청소, 토요일',
  chooseButton: '선택하기',
} as const;

/** `arrived`: a quote is waiting to be read (`brand`); `talking`: a conversation is under way (`muted`). */
type QuoteStatus = 'arrived' | 'talking';

type ExpertQuote = {
  name: string;
  status: QuoteStatus;
  /** The quote the client is about to pick: outlined, with the choose button. */
  chosen?: boolean;
};

const quotes: readonly ExpertQuote[] = [
  { name: '김○○', status: 'arrived', chosen: true },
  { name: '이○○', status: 'talking' },
  { name: '박○○', status: 'arrived' },
];

const statusTexts: Record<QuoteStatus, string> = {
  arrived: '견적 도착',
  talking: '대화 중',
};

const statusClasses: Record<QuoteStatus, string> = {
  arrived: 'font-semibold text-brand',
  talking: 'font-medium text-muted',
};

const statusIcons: Record<QuoteStatus, DrawnIconName> = {
  arrived: 'document',
  talking: 'comment',
};

/** The request the client posted, as the screen's heading. */
function QuoteRequest() {
  return (
    <div className="flex items-center gap-3 border-b border-rule-soft bg-drawn-tint px-4 py-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-brand-50 text-brand">
        <DrawnIcon name="calendar" className="h-5 w-5" />
      </span>
      <p className="min-w-0 whitespace-nowrap text-drawn-title">{expertQuotesTexts.request}</p>
    </div>
  );
}

/** One expert who answered: picture square, name, status; the chosen one carries the choose button. */
function QuoteRow({ quote }: { quote: ExpertQuote }) {
  return (
    <li
      className={classNames(
        'flex h-13.5 items-center gap-3 rounded-sm border px-3',
        quote.chosen ? 'border-brand-200 bg-ground' : 'border-rule-soft bg-ground',
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-drawn-fill text-muted">
        <DrawnIcon name="user" className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="whitespace-nowrap font-semibold">{quote.name}</p>
        <p className={classNames('flex items-center gap-1 whitespace-nowrap text-drawn-xs', statusClasses[quote.status])}>
          <DrawnIcon name={statusIcons[quote.status]} className="h-3.5 w-3.5 shrink-0" />
          {statusTexts[quote.status]}
        </p>
      </div>
      {quote.chosen ? <DrawnButton label={expertQuotesTexts.chooseButton} size="small" className="shrink-0" /> : null}
    </li>
  );
}

/** Drawn list of the quotes experts sent for one request; the first is about to be chosen. */
export function ExpertQuotesWindow() {
  return (
    <DrawnFrame label={expertQuotesTexts.ariaLabel}>
      <DrawnWindow title={expertQuotesTexts.windowTitle} className="h-75">
        <QuoteRequest />
        <ul className="flex flex-col gap-2 px-4 pt-2.5">
          {quotes.map((quote) => (
            <QuoteRow key={quote.name} quote={quote} />
          ))}
        </ul>
      </DrawnWindow>
    </DrawnFrame>
  );
}
