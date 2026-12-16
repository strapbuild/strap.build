import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnWindow } from '@/components/drawn/drawn-window';
import { DrawnToggle } from '../drawn-controls';

type CollectionRunState = 'done' | 'stopped';

type CollectionRun = {
  day: string;
  status: string;
  state: CollectionRunState;
};

const collectionRunsTexts = {
  ariaLabel: '예시 화면: 정해진 시간에 도는 자료 수집 기록',
  windowTitle: '자동 수집',
  schedule: '매일 오전 7:00 실행',
  reportFile: '주간 보고서.xlsx',
} as const;

const collectionRuns: readonly CollectionRun[] = [
  { day: '월', status: '완료', state: 'done' },
  { day: '화', status: '완료', state: 'done' },
  { day: '수', status: '멈춤, 알림 보냄', state: 'stopped' },
  { day: '목', status: '완료', state: 'done' },
];

const runDotClasses: Record<CollectionRunState, string> = {
  done: 'bg-status-ok-pale text-status-ok',
  stopped: 'bg-brand text-on-brand',
};

const runStatusClasses: Record<CollectionRunState, string> = {
  done: 'bg-status-ok-pale text-status-ok',
  stopped: 'bg-brand-50 text-brand-dark',
};

/** One run of the schedule: its day on a line joining the runs, then its result; a stopped run is raised in `brand`. */
function CollectionRunRow({ run, last }: { run: CollectionRun; last: boolean }) {
  return (
    <li className="relative flex h-8 items-center gap-3">
      {last ? null : <span className="absolute left-3 top-7 h-2.5 w-px bg-rule-strong" />}
      <span className={classNames('relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full', runDotClasses[run.state])}>
        <DrawnIcon name={run.state === 'done' ? 'check' : 'bell'} className="h-3.5 w-3.5" />
      </span>
      <span className="w-4 shrink-0 font-semibold">{run.day}</span>
      <span className={classNames('whitespace-nowrap rounded-sm px-2 py-0.5 text-drawn-xs font-semibold', runStatusClasses[run.state])}>
        {run.status}
      </span>
    </li>
  );
}

/** Drawn schedule for a daily collection job: the schedule switched on, the log of this week's runs, the report it fills. */
export function CollectionRunsWindow() {
  const texts = collectionRunsTexts;
  return (
    <DrawnFrame label={texts.ariaLabel}>
      <DrawnWindow title={texts.windowTitle} className="h-75">
        <div className="px-4">
          <div className="flex h-12 items-center gap-2.5 border-b border-rule-soft">
            <DrawnIcon name="calendar" className="h-5 w-5 shrink-0 text-brand" />
            <p className="min-w-0 flex-1 whitespace-nowrap font-semibold">{texts.schedule}</p>
            <DrawnToggle on />
          </div>
          <ol className="flex flex-col gap-0.5 py-2">
            {collectionRuns.map((run, index) => (
              <CollectionRunRow key={run.day} run={run} last={index === collectionRuns.length - 1} />
            ))}
          </ol>
          <div className="flex h-11 items-center gap-2.5 rounded-sm border border-rule px-3">
            <DrawnIcon name="document" className="h-5 w-5 shrink-0 text-status-ok" />
            <p className="min-w-0 whitespace-nowrap text-drawn-sm font-semibold">{texts.reportFile}</p>
          </div>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
