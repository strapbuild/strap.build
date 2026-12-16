import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnNote } from '@/components/drawn/drawn-note';
import { DrawnPaperSheet } from '@/components/drawn/drawn-paper-sheet';

type FunctionListRow = {
  text: string;
  status: string;
  /** `confirmed` shows a check and a done status; `commented` a comment icon and a waiting status. */
  state: 'confirmed' | 'commented';
  /** Inset note drawn under the row. */
  note?: { label: string; text: string };
  /** Left out of the phone layout. */
  desktopOnly?: boolean;
};

const ariaLabel = '예시 화면: 만들 기능을 적은 목록과 확인 표시';
const title = '기능 목록';
const subtitle = '만들기 전에 함께 확인합니다';

const rows: readonly FunctionListRow[] = [
  { text: '회원가입과 로그인', status: '확인함', state: 'confirmed' },
  { text: '공간 예약', status: '확인함', state: 'confirmed' },
  {
    text: '예약 알림',
    status: '의견 있음',
    state: 'commented',
    note: { label: '의견', text: '문자 대신 앱 알림으로 받기' },
  },
  { text: '관리자 예약 목록', status: '확인함', state: 'confirmed', desktopOnly: true },
];

function FunctionListItem({ row }: { row: FunctionListRow }) {
  const confirmed = row.state === 'confirmed';
  return (
    <li className={`border-t border-rule-soft first:border-t-0 ${row.desktopOnly ? 'hidden md:block' : ''}`.trim()}>
      <div className="flex items-start gap-3 py-3">
        <DrawnIcon name={confirmed ? 'check' : 'comment'} className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        <span className="min-w-0 flex-1">{row.text}</span>
        <span className={`mt-0.5 whitespace-nowrap text-drawn-xs ${confirmed ? 'text-muted' : 'text-brand'}`}>{row.status}</span>
      </div>
      {row.note ? <DrawnNote variant="inset" label={row.note.label} text={row.note.text} className="mb-3 ml-7" /> : null}
    </li>
  );
}

/** A written list of the functions to build, each confirmed or carrying a comment. */
export function FunctionListSheet() {
  return (
    <DrawnFrame label={ariaLabel}>
      <DrawnPaperSheet title={title} subtitle={subtitle} fillCell>
        <ul>
          {rows.map((row) => (
            <FunctionListItem key={row.text} row={row} />
          ))}
        </ul>
      </DrawnPaperSheet>
    </DrawnFrame>
  );
}
