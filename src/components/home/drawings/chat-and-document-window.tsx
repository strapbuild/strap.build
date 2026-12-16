import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const chatAndDocumentTexts = {
  ariaLabel: '예시 화면: 문의에 답하는 챗봇과 서류에서 읽어 낸 글자',
  windowTitle: '상담 도우미와 서류 읽기',
  firstQuestion: '토요일 4명 예약 되나요?',
  firstAnswer: '네, 토요일 오후에 4인 공간이 비어 있습니다.',
  quickReplies: ['예약하기', '다른 날 보기'],
  secondQuestion: '주차도 되나요?',
  secondAnswer: '건물 지하 주차장을 쓰실 수 있습니다.',
  answerSource: '이용 안내 문서에서 찾은 답',
  sheetTitle: '사업자등록증',
  readFields: [
    { name: '상호', value: '○○상사' },
    { name: '대표자', value: '김○○' },
  ],
} as const;

/** Text lines of the drawn certificate as bars; `highlighted` marks the lines the reader picked out. */
const sheetLines: readonly { width: string; highlighted: boolean }[] = [
  { width: 'w-4/5', highlighted: false },
  { width: 'w-1/2', highlighted: true },
  { width: 'w-11/12', highlighted: false },
  { width: 'w-2/5', highlighted: true },
  { width: 'w-3/4', highlighted: false },
  { width: 'w-2/3', highlighted: false },
];

/** A question the visitor typed, on the right. */
function ChatUserBubble({ text }: { text: string }) {
  return <p className="ml-10 self-end rounded-sm bg-brand px-3 py-2 text-drawn-sm text-on-brand">{text}</p>;
}

/** An answer from the chatbot, on the left, optionally with the line saying where the answer came from. */
function ChatBotBubble({ text, source }: { text: string; source?: string }) {
  return (
    <div className="mr-10 self-start rounded-sm border border-rule bg-ground px-3 py-2 text-drawn-sm">
      <p>{text}</p>
      {source ? (
        <p className="mt-1.5 flex items-center gap-1 text-drawn-xs text-muted">
          <DrawnIcon name="document" className="h-3.5 w-3.5 shrink-0" />
          {source}
        </p>
      ) : null}
    </div>
  );
}

/** Two drawn reply buttons under an answer; left out of the phone layout. */
function ChatQuickReplies({ replies }: { replies: readonly string[] }) {
  return (
    <div className="hidden flex-wrap gap-1.5 md:flex">
      {replies.map((reply) => (
        <span
          key={reply}
          className="flex h-7 items-center rounded-sm border border-brand-200 bg-ground px-3 text-drawn-xs font-semibold text-brand"
        >
          {reply}
        </span>
      ))}
    </div>
  );
}

/** The chat column: two questions, two answers, the second citing a document. */
function ChatConversation() {
  const texts = chatAndDocumentTexts;
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2.5 bg-drawn-tint px-4 py-4">
      <ChatUserBubble text={texts.firstQuestion} />
      <ChatBotBubble text={texts.firstAnswer} />
      <ChatQuickReplies replies={texts.quickReplies} />
      <ChatUserBubble text={texts.secondQuestion} />
      <ChatBotBubble text={texts.secondAnswer} source={texts.answerSource} />
    </div>
  );
}

/**
 * The certificate drawn as a paper sheet inside the window. Built here rather than with the shared paper sheet,
 * which prints its own example label: the window already carries the drawing's single label.
 */
function CertificateSheet() {
  return (
    <div className="rounded-sm border border-rule bg-ground px-4 pb-4 pt-3.5">
      <p className="border-b-2 border-ink pb-2.5 text-drawn-title">{chatAndDocumentTexts.sheetTitle}</p>
      <div className="mt-3.5 flex flex-col gap-2.5">
        {sheetLines.map((line, index) => (
          <span
            key={index}
            className={
              line.highlighted
                ? `block h-2 rounded-sm bg-brand-100 ring-1 ring-brand ${line.width}`
                : `block h-1.5 rounded-sm bg-drawn-fill ${line.width}`
            }
          />
        ))}
      </div>
    </div>
  );
}

/** The values read off the highlighted lines, each confirmed with a check. */
function CertificateReadout() {
  return (
    <dl className="mt-3 text-drawn-sm">
      {chatAndDocumentTexts.readFields.map((field) => (
        <div key={field.name} className="flex items-center justify-between gap-3 border-t border-rule-soft py-2">
          <dt className="font-medium text-muted">{field.name}</dt>
          <dd className="flex items-center gap-1.5 font-semibold">
            {field.value}
            <DrawnIcon name="check" className="h-3.5 w-3.5 shrink-0 text-status-ok" />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Drawn chatbot beside a document reader; below `md` the chat sits above the sheet and the quick replies are left out. */
export function ChatAndDocumentWindow() {
  return (
    <DrawnFrame label={chatAndDocumentTexts.ariaLabel}>
      <DrawnWindow title={chatAndDocumentTexts.windowTitle}>
        <div className="flex flex-col md:flex-row">
          <ChatConversation />
          <div className="border-t border-rule-soft p-4 md:w-60 md:shrink-0 md:border-l md:border-t-0">
            <CertificateSheet />
            <CertificateReadout />
          </div>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
