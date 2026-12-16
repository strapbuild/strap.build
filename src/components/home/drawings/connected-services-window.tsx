import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnWindow } from '@/components/drawn/drawn-window';
import { DrawnToggle } from './drawn-controls';

const ariaLabel = '예시 화면: 서버에 연결된 서비스와 처리 기록';
const windowTitle = '연결된 서비스';

type ConnectedService = { label: string; on: boolean };

const services: readonly ConnectedService[] = [
  { label: '결제', on: true },
  { label: '문자 알림', on: true },
  { label: '회계 프로그램', on: true },
  { label: '지도', on: false },
];

const logHeading = '처리 기록';

type LogLine = { time: string; text: string };

const logLines: readonly LogLine[] = [
  { time: '방금', text: '결제 완료를 받아 예약 확정' },
  { time: '1분 전', text: '예약 문자 보냄' },
  { time: '3분 전', text: '매출을 회계 프로그램에 기록' },
];

function ServiceList() {
  return (
    <ul className="min-w-0 flex-1">
      {services.map((service) => (
        <li key={service.label} className="flex items-center gap-3 border-b border-rule-soft py-3 last:border-b-0">
          <span className="min-w-0 font-semibold">{service.label}</span>
          <DrawnToggle on={service.on} className="ml-auto" />
        </li>
      ))}
    </ul>
  );
}

function ProcessingLog() {
  return (
    <div className="rounded-sm bg-panel p-4 md:w-60 md:shrink-0">
      <p className="text-drawn-sm font-semibold text-panel-muted">{logHeading}</p>
      <ul className="mt-2">
        {logLines.map((line) => (
          <li key={line.time} className="border-t border-panel-muted/20 py-2.5 first:border-t-0 first:pt-0 last:pb-0">
            <p className="text-drawn-xs text-panel-muted">{line.time}</p>
            <p className="mt-0.5 text-drawn-sm text-panel-text">{line.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Drawn settings of the services a server is connected to, on or off, beside (under, on phone) a dark log of what it just handled. */
export function ConnectedServicesWindow() {
  return (
    <DrawnFrame label={ariaLabel}>
      <DrawnWindow title={windowTitle}>
        <div className="flex flex-col gap-4 p-4 md:flex-row md:items-start md:gap-5 md:p-5">
          <ServiceList />
          <ProcessingLog />
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
