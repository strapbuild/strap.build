import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { notFoundContent, notFoundMetadata } from '../src/content/not-found';

describe('not-found content', () => {
  it('says in Korean that the page is not there and offers the first screen', () => {
    expect(notFoundContent).toEqual({
      heading: '페이지를 찾을 수 없습니다',
      text: '주소가 바뀌었거나 없는 주소입니다.',
      buttonLabel: '첫 화면으로 가기',
      buttonHref: '/',
    });
  });

  it('sets a Korean document title and keeps the page out of search results', () => {
    expect(notFoundMetadata.title).toBe('페이지를 찾을 수 없습니다 | 스트랩빌드');
    expect(notFoundMetadata.robots).toEqual({ index: false });
  });

  it('is the root not-found route and exports that metadata', () => {
    const source: string = readFileSync(join(__dirname, '..', 'src', 'app', 'not-found.tsx'), 'utf8');
    expect(source).toContain('export const metadata: Metadata = notFoundMetadata;');
    expect(source).toContain('export default function NotFoundPage');
    expect(source).not.toMatch(/HeaderBar|Footer|Drawn|<img/);
  });
});
