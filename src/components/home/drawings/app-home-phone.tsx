import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnPhone } from '@/components/drawn/drawn-phone';
import type { DrawnPhoneTab } from '@/components/drawn/drawn-phone-tab-bar';
import { DrawnRoomPicture } from '@/components/drawn/drawn-room-picture';

const ariaLabel = '예시 화면: 공간을 찾는 모바일 앱 첫 화면';

const greeting = '안녕하세요';
const question = '어떤 공간을 찾으세요?';

type SpaceChip = { label: string; current?: boolean };

const chips: readonly SpaceChip[] = [{ label: '전체', current: true }, { label: '회의실' }, { label: '스튜디오' }];

type SpaceCard = { name: string; detail: string };

const spaces: readonly SpaceCard[] = [
  { name: '공간 A', detail: '4인, 회의실' },
  { name: '공간 B', detail: '8인, 스튜디오' },
];

const tabs: readonly DrawnPhoneTab[] = [
  { label: '홈', icon: 'home', current: true },
  { label: '예약', icon: 'calendar' },
  { label: '알림', icon: 'bell' },
  { label: '내 정보', icon: 'user' },
];

/** Drawn first screen of a mobile app for finding a space: greeting, search, category chips, two space cards, tab bar. */
export function AppHomePhone() {
  return (
    <DrawnFrame label={ariaLabel}>
      <DrawnPhone size="full" tabs={tabs}>
        <div className="flex flex-col gap-3.5 px-4 pb-4 pt-2">
          <div>
            <p className="text-drawn-sm text-muted">{greeting}</p>
            <p className="text-drawn-heading">{question}</p>
          </div>
          <span className="flex h-10 items-center rounded-sm bg-ground-pale px-3 text-muted">
            <DrawnIcon name="search" className="h-4 w-4" />
          </span>
          <ul className="flex gap-1.5">
            {chips.map((chip) => (
              <li
                key={chip.label}
                className={classNames(
                  'flex h-8 items-center whitespace-nowrap rounded-sm border px-3 text-drawn-xs font-semibold',
                  chip.current ? 'border-brand bg-brand text-on-brand' : 'border-rule-strong text-ink-soft',
                )}
              >
                {chip.label}
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-2.5">
            {spaces.map((space) => (
              <li key={space.name} className="flex items-center gap-3 rounded-sm border border-rule-soft p-2">
                <DrawnRoomPicture className="h-18 w-18 shrink-0 rounded-sm" />
                <div className="min-w-0">
                  <p className="text-drawn-title">{space.name}</p>
                  <p className="mt-0.5 text-drawn-sm text-muted">{space.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </DrawnPhone>
    </DrawnFrame>
  );
}
