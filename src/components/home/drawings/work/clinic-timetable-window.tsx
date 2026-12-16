import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const clinicTimetableTexts = {
  ariaLabel: '예시 화면: 병원 예약과 접수 시간표',
  windowTitle: '오늘 진료',
  rooms: ['진료실 1', '진료실 2'],
  currentRoom: '진료실 1',
  addBooking: '예약 추가',
} as const;

/** `seeing`: with the doctor now; `checkedIn`: arrived and waiting; `booked`: still to come; `free`: nobody booked. */
type ClinicSlotState = 'seeing' | 'checkedIn' | 'booked' | 'free';

type ClinicSlot = {
  time: string;
  state: ClinicSlotState;
  /** Patient name; left out for a free slot. */
  patient?: string;
  status: string;
};

const clinicSlots: readonly ClinicSlot[] = [
  { time: '오전 9:00', patient: '김○○', status: '진료 중', state: 'seeing' },
  { time: '오전 9:30', patient: '이○○', status: '접수', state: 'checkedIn' },
  { time: '오전 10:00', patient: '박○○', status: '예약', state: 'booked' },
  { time: '오전 10:30', status: '비어 있음', state: 'free' },
];

const slotBlockClasses: Record<ClinicSlotState, string> = {
  seeing: 'border-brand bg-brand',
  checkedIn: 'border-brand-200 bg-brand-50',
  booked: 'border-rule-strong bg-ground',
  free: 'border-dashed border-rule-strong bg-ground',
};

const slotPatientClasses: Record<ClinicSlotState, string> = {
  seeing: 'text-on-brand',
  checkedIn: 'text-ink',
  booked: 'text-ink',
  free: 'text-muted',
};

const slotStatusClasses: Record<ClinicSlotState, string> = {
  seeing: 'text-on-brand-soft',
  checkedIn: 'text-brand-dark',
  booked: 'text-muted',
  free: 'text-muted',
};

/** The room switch and the add button above the timetable. */
function ClinicTimetableBar() {
  const texts = clinicTimetableTexts;
  return (
    <div className="flex items-center gap-1.5 border-b border-rule-soft px-3 py-2.5">
      {texts.rooms.map((room) => (
        <span
          key={room}
          className={classNames(
            'flex h-8 items-center whitespace-nowrap rounded-sm px-2.5 text-drawn-xs font-semibold',
            room === texts.currentRoom ? 'bg-brand-50 text-brand' : 'bg-ground-pale text-muted',
          )}
        >
          {room}
        </span>
      ))}
      <span className="ml-auto flex items-center gap-1 whitespace-nowrap text-drawn-xs font-semibold text-brand">
        <DrawnIcon name="calendar" className="h-4 w-4 shrink-0" />
        {texts.addBooking}
      </span>
    </div>
  );
}

/** One half hour: its time at the left, the booking block or the free slot beside it. */
function ClinicSlotRow({ slot }: { slot: ClinicSlot }) {
  return (
    <li className="flex h-12 items-center gap-2 px-3">
      <span className="w-17 shrink-0 whitespace-nowrap text-drawn-xs font-medium tabular-nums text-muted">{slot.time}</span>
      <span
        className={classNames(
          'flex h-9.5 min-w-0 flex-1 items-center gap-2 rounded-sm border px-3 text-drawn-sm',
          slotBlockClasses[slot.state],
        )}
      >
        {slot.patient ? (
          <span className={classNames('whitespace-nowrap font-semibold', slotPatientClasses[slot.state])}>{slot.patient}</span>
        ) : null}
        <span className={classNames('whitespace-nowrap', slot.patient ? 'ml-auto font-medium' : '', slotStatusClasses[slot.state])}>
          {slot.status}
        </span>
      </span>
    </li>
  );
}

/** Drawn clinic timetable for today: one patient with the doctor, one checked in, one booked and one free half hour. */
export function ClinicTimetableWindow() {
  return (
    <DrawnFrame label={clinicTimetableTexts.ariaLabel} className="h-full">
      <DrawnWindow title={clinicTimetableTexts.windowTitle} layout="phone" className="h-full">
        <ClinicTimetableBar />
        <ol className="divide-y divide-rule-soft">
          {clinicSlots.map((slot) => (
            <ClinicSlotRow key={slot.time} slot={slot} />
          ))}
        </ol>
      </DrawnWindow>
    </DrawnFrame>
  );
}
