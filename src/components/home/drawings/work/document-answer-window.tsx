import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const documentAnswerTexts = {
  ariaLabel: '예시 화면: 문서에서 근거를 찾아 답하는 챗봇',
  windowTitle: '문서 챗봇',
  question: '필터는 언제 갈아야 하나요?',
  answer: '6개월마다 교체합니다.',
  sourceName: '사용 설명서 12쪽',
  sourceSentence: '필터는 6개월마다 교체해 주세요.',
} as const;

/** Widths of the unmarked lines around the cited sentence, before and after it. */
const passageLinesBefore: readonly string[] = ['w-11/12'];
const passageLinesAfter: readonly string[] = ['w-4/5'];

/** A plain line of the source page, drawn as a bar. */
function PassageLine({ width }: { width: string }) {
  return <span className={`block h-1.5 rounded-sm bg-drawn-fill ${width}`} />;
}

/** The page the answer rests on: its name, the lines around the answer, and the cited sentence marked. */
function SourcePassage() {
  const texts = documentAnswerTexts;
  return (
    <div className="mt-2 rounded-sm border border-rule bg-ground px-3 pb-3 pt-2.5">
      <p className="flex items-center gap-1.5 text-drawn-xs font-semibold text-muted">
        <DrawnIcon name="document" className="h-4 w-4 shrink-0" />
        {texts.sourceName}
      </p>
      <div className="mt-2.5 flex flex-col gap-2">
        {passageLinesBefore.map((width) => (
          <PassageLine key={width} width={width} />
        ))}
        <p className="-mx-1 whitespace-nowrap rounded-sm bg-brand-100 px-1 text-drawn-sm font-semibold text-brand">
          {texts.sourceSentence}
        </p>
        {passageLinesAfter.map((width) => (
          <PassageLine key={width} width={width} />
        ))}
      </div>
    </div>
  );
}

/** Drawn chatbot over a company document: a question, a short answer and, under it, the marked sentence it came from. */
export function DocumentAnswerWindow() {
  const texts = documentAnswerTexts;
  return (
    <DrawnFrame label={texts.ariaLabel}>
      <DrawnWindow title={texts.windowTitle} className="h-75">
        <div className="flex h-75 flex-col bg-drawn-tint px-4 pt-3.5">
          <p className="ml-10 self-end whitespace-nowrap rounded-sm bg-brand px-3 py-2 text-drawn-sm text-on-brand">{texts.question}</p>
          <div className="mt-2.5">
            <p className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-brand-50 text-brand">
                <DrawnIcon name="comment" className="h-3.5 w-3.5" />
              </span>
              <span className="rounded-sm border border-rule bg-ground px-3 py-2 font-semibold">{texts.answer}</span>
            </p>
            <div className="ml-8">
              <SourcePassage />
            </div>
          </div>
          <span className="mt-3 flex h-9 shrink-0 items-center rounded-sm border border-rule bg-ground px-3">
            <span className="h-4 w-px bg-brand" />
          </span>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
