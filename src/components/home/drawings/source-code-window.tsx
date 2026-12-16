import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnWindow } from '@/components/drawn/drawn-window';

type SourceTreeRow = {
  name: string;
  kind: 'folder' | 'file';
  /** The root folder; its children are indented. */
  root?: boolean;
};

const ariaLabel = '예시 화면: 고객님께 전달하는 소스 코드 폴더';
const windowTitle = '소스 코드';
const handoverLine = '계약을 모두 마치면 고객님께 전달';

const treeRows: readonly SourceTreeRow[] = [
  { name: '소스 코드 (전체 원본)', kind: 'folder', root: true },
  { name: '앱', kind: 'folder' },
  { name: '웹', kind: 'folder' },
  { name: '관리자 페이지', kind: 'folder' },
  { name: '서버', kind: 'folder' },
  { name: '설치와 실행 안내', kind: 'file' },
];

/** The folder of the full source code, with the line saying when it is handed over. */
export function SourceCodeWindow() {
  return (
    <DrawnFrame label={ariaLabel}>
      <DrawnWindow title={windowTitle}>
        <ul className="px-4 py-1 md:px-5">
          {treeRows.map((row) => (
            <li
              key={row.name}
              className={`flex h-10 items-center gap-2.5 border-b border-rule-soft last:border-b-0 ${row.root ? 'font-semibold' : 'pl-7'}`}
            >
              <DrawnIcon name={row.kind === 'folder' ? 'folder' : 'document'} className="h-5 w-5 shrink-0 text-muted" />
              <span className="min-w-0">{row.name}</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-rule bg-drawn-tint px-4 py-3 text-drawn-sm text-muted md:px-5">{handoverLine}</p>
      </DrawnWindow>
    </DrawnFrame>
  );
}
