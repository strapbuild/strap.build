import type { ReactNode } from 'react';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnNote } from '@/components/drawn/drawn-note';
import { DrawnRoomPicture } from '@/components/drawn/drawn-room-picture';
import { DrawnWindow } from '@/components/drawn/drawn-window';

type WeekTab = {
  label: string;
  current?: boolean;
  /** Left out of the phone layout. */
  desktopOnly?: boolean;
};

const ariaLabel = '예시 화면: 이번 주 데모와 남긴 의견';
const windowTitle = '데모 화면';

const weekTabs: readonly WeekTab[] = [
  { label: '1주 차', desktopOnly: true },
  { label: '2주 차', desktopOnly: true },
  { label: '3주 차' },
  { label: '이번 주 데모', current: true },
];

const phoneScreenTitle = '공간 예약';
const roomNames: readonly string[] = ['공간 A', '공간 B'];
const requestButtonLabel = '예약 요청';
const note = { label: '의견', text: "버튼 이름을 '예약하기'로 바꾸기" } as const;

const doneHeading = '이번 주에 된 것';
const doneItems: readonly string[] = ['공간 목록', '예약 요청 화면', '관리자 알림'];
const nextHeading = '다음 주';
const nextItems: readonly string[] = ['예약 확정 알림'];

function WeekTabs() {
  return (
    <ul className="flex gap-5 border-b border-rule-soft px-4 text-drawn-xs md:px-5">
      {weekTabs.map((tab) => (
        <li
          key={tab.label}
          className={`-mb-px whitespace-nowrap border-b-2 py-2.5 ${
            tab.current ? 'border-brand font-semibold text-brand' : 'border-transparent text-muted'
          } ${tab.desktopOnly ? 'hidden md:block' : ''}`.trim()}
        >
          {tab.label}
        </li>
      ))}
    </ul>
  );
}

/**
 * The small drawn phone, drawn here without its own example label:
 * the window around it already carries the drawing's one example label.
 */
function DemoPhone({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-100 w-60 shrink-0 flex-col overflow-hidden rounded-phone border-6 border-panel bg-ground">
      <span className="absolute left-1/2 top-3 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-panel" />
      <div className="flex h-10.5 shrink-0 items-center justify-end px-4 pt-1">
        <span className="flex items-center gap-1 text-ink">
          <DrawnIcon name="signal" className="h-4 w-4" />
          <DrawnIcon name="battery" className="h-4 w-4" />
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

function BookingScreen() {
  return (
    <div className="flex flex-col px-4 pt-2">
      <p className="text-drawn-title">{phoneScreenTitle}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {roomNames.map((room) => (
          <li key={room} className="flex items-center gap-3 rounded-sm bg-drawn-tint p-2 font-semibold">
            <DrawnRoomPicture className="h-10 w-10 shrink-0 rounded-sm" />
            {room}
          </li>
        ))}
      </ul>
      <span className="mt-4 flex h-9 items-center self-start rounded-sm bg-brand px-4 text-drawn-sm font-semibold text-on-brand">
        {requestButtonLabel}
      </span>
    </div>
  );
}

function ProgressList({ heading, items, icon }: { heading: string; items: readonly string[]; icon: 'check' | 'calendar' }) {
  return (
    <div>
      <p className="text-drawn-sm font-semibold">{heading}</p>
      <ul className="mt-2 flex flex-col gap-2 text-drawn-sm">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <DrawnIcon name={icon} className={`mt-0.5 h-4 w-4 shrink-0 ${icon === 'check' ? 'text-brand' : 'text-muted'}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** This week's demo: the running screen with a comment pinned on it, what got done and what comes next. */
export function WeeklyDemoWindow() {
  return (
    <DrawnFrame label={ariaLabel}>
      <DrawnWindow title={windowTitle}>
        <WeekTabs />
        <div className="flex flex-col md:flex-row">
          <div className="relative bg-drawn-tint px-4 py-5 md:flex-1 md:px-6 md:py-6">
            <DemoPhone>
              <BookingScreen />
            </DemoPhone>
            <DrawnNote
              variant="pinned"
              pinSide="left"
              pinLineClassName="top-7 w-13.5"
              label={note.label}
              text={note.text}
              className="mt-3 w-60 md:absolute md:left-44 md:top-60 md:mt-0 md:w-40"
            />
          </div>
          <div className="flex flex-col gap-5 border-t border-rule-soft p-4 md:w-44 md:border-l md:border-t-0 md:p-5">
            <ProgressList heading={doneHeading} items={doneItems} icon="check" />
            <div className="hidden md:block">
              <ProgressList heading={nextHeading} items={nextItems} icon="calendar" />
            </div>
          </div>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
