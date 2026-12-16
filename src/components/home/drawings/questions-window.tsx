import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnWindow } from '@/components/drawn/drawn-window';

type QuestionRow = {
  title: string;
  meta: string;
  status: string;
  /** `answered` is a done status, `checking` a waiting one. */
  state: 'answered' | 'checking';
};

const ariaLabel = '예시 화면: 질문과 요청에 대표가 답한 목록';
const windowTitle = '질문과 요청';

const rows: readonly QuestionRow[] = [
  { title: '예약 취소 버튼 추가', meta: '답한 사람: 대표', status: '답변함', state: 'answered' },
  { title: '취소 때 관리자에게 알림', meta: '답한 사람: 대표', status: '답변함', state: 'answered' },
  { title: '결제 수단 추가 문의', meta: '대표가 확인하는 중', status: '확인 중', state: 'checking' },
];

/** A list of the client's questions and requests, who answered each and its status. */
export function QuestionsWindow() {
  return (
    <DrawnFrame label={ariaLabel}>
      <DrawnWindow title={windowTitle}>
        <ul>
          {rows.map((row) => (
            <li
              key={row.title}
              className="flex flex-col gap-1 border-t border-rule-soft px-4 py-3 first:border-t-0 md:flex-row md:items-center md:justify-between md:gap-4 md:px-5"
            >
              <div className="min-w-0">
                <p className="font-semibold">{row.title}</p>
                <p className="text-drawn-sm text-muted">{row.meta}</p>
              </div>
              <span className={`whitespace-nowrap text-drawn-xs font-semibold ${row.state === 'answered' ? 'text-muted' : 'text-brand'}`}>
                {row.status}
              </span>
            </li>
          ))}
        </ul>
      </DrawnWindow>
    </DrawnFrame>
  );
}
