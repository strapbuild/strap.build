import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnLineChart, type DrawnLineChartSeries } from '@/components/drawn/drawn-line-chart';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const fineTuningTexts = {
  ariaLabel: '예시 화면: AI 모델 추가 학습 단계와 답 비교',
  windowTitle: '추가 학습',
  steps: ['데이터 정리', '기준 모델 고르기', '추가 학습', '결과 확인', '서비스에 적용'],
  currentStep: '추가 학습',
  chartTitle: '학습할수록 줄어드는 오답',
  baseModel: '기준 모델',
  tunedModel: '추가 학습 모델',
  comparisonTitle: '같은 질문, 두 모델의 답',
  question: '주차 되나요?',
  baseAnswer: '주차 정보를 찾지 못했습니다.',
  tunedAnswer: '네, 건물 지하 주차장을 쓰실 수 있습니다.',
} as const;

/** Wrong answers over training: the base model stays level, the tuned model falls. Heights only, no figures are shown. */
const wrongAnswers: readonly DrawnLineChartSeries[] = [
  { values: [0.72, 0.72, 0.71, 0.72, 0.71, 0.72, 0.71], tone: 'brand-300' },
  { values: [0.72, 0.56, 0.42, 0.32, 0.25, 0.2, 0.17], tone: 'brand' },
];

type FineTuningStepState = 'done' | 'current' | 'waiting';

const stepDotClasses: Record<FineTuningStepState, string> = {
  done: 'bg-status-ok-pale text-status-ok',
  current: 'bg-brand text-on-brand',
  waiting: 'bg-drawn-fill text-muted',
};

const stepLabelClasses: Record<FineTuningStepState, string> = {
  done: 'text-muted',
  current: 'font-semibold text-ink',
  waiting: 'text-muted',
};

/** A drawn vertical step list: done steps carry a check, the current and later steps their number. */
function FineTuningStepList({ steps, current }: { steps: readonly string[]; current: string }) {
  const currentIndex = steps.indexOf(current);
  return (
    <ol className="flex flex-col gap-1">
      {steps.map((step, index) => {
        const state: FineTuningStepState = index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'waiting';
        return (
          <li key={step} className="flex h-8 items-center gap-2.5 text-drawn-sm">
            <span
              className={`flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full text-drawn-xs font-semibold ${stepDotClasses[state]}`}
            >
              {state === 'done' ? <DrawnIcon name="check" className="h-3 w-3" /> : index + 1}
            </span>
            <span className={stepLabelClasses[state]}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** The two-line chart with its title and legend; desktop layout only. */
function FineTuningChart() {
  const texts = fineTuningTexts;
  return (
    <div className="hidden border-b border-rule-soft px-5 pb-5 pt-4 md:block">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="text-drawn-sm font-semibold">{texts.chartTitle}</p>
        <div className="flex gap-3 text-drawn-xs text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 bg-brand-300" />
            {texts.baseModel}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 bg-brand" />
            {texts.tunedModel}
          </span>
        </div>
      </div>
      <DrawnLineChart series={wrongAnswers} chartClassName="h-28" className="mt-3" />
    </div>
  );
}

/** One model's answer: its name over the text; the tuned model's answer is drawn as the selected one. */
function FineTuningAnswer({ model, answer, tuned }: { model: string; answer: string; tuned: boolean }) {
  return (
    <div
      className={
        tuned ? 'rounded-sm border border-brand bg-brand-50 px-3 py-2' : 'rounded-sm border border-rule-strong bg-ground px-3 py-2'
      }
    >
      <p className={tuned ? 'text-drawn-xs font-semibold text-brand' : 'text-drawn-xs font-semibold text-muted'}>{model}</p>
      <p className="text-drawn-sm">{answer}</p>
    </div>
  );
}

/** The same question put to both models, with both answers. */
function FineTuningComparison() {
  const texts = fineTuningTexts;
  return (
    <div className="flex flex-col gap-2 px-4 py-4 md:px-5">
      <p className="text-drawn-sm font-semibold">{texts.comparisonTitle}</p>
      <p className="rounded-sm bg-ground-pale px-3 py-2 text-drawn-sm font-semibold">{texts.question}</p>
      <FineTuningAnswer model={texts.baseModel} answer={texts.baseAnswer} tuned={false} />
      <FineTuningAnswer model={texts.tunedModel} answer={texts.tunedAnswer} tuned />
    </div>
  );
}

/** Drawn fine-tuning screen: the training steps, the falling wrong-answer chart and two answers compared; below `md` the chart is left out. */
export function FineTuningWindow() {
  return (
    <DrawnFrame label={fineTuningTexts.ariaLabel}>
      <DrawnWindow title={fineTuningTexts.windowTitle}>
        <div className="flex flex-col md:flex-row">
          <div className="border-b border-rule-soft px-4 py-3 md:w-44 md:shrink-0 md:border-b-0 md:border-r md:py-4">
            <FineTuningStepList steps={fineTuningTexts.steps} current={fineTuningTexts.currentStep} />
          </div>
          <div className="min-w-0 flex-1">
            <FineTuningChart />
            <FineTuningComparison />
          </div>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
