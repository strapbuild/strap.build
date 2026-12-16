import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WorkList } from '../src/components/work-list';

const render = (entries: Parameters<typeof WorkList>[0]['entries']): string =>
  renderToStaticMarkup(createElement(WorkList, { labelledBy: 'list-heading', entries }));

describe('work list', () => {
  it('puts a given drawing in the fixed-height slot under the text', () => {
    const markup: string = render([{ title: '가', line: '나', drawing: createElement('svg', { 'data-drawing': 'yes' }) }]);
    expect(markup).toContain('<div class="mt-6 h-75 overflow-hidden"><svg data-drawing="yes"></svg></div>');
    expect(markup.indexOf('나')).toBeLessThan(markup.indexOf('h-75'));
  });

  it('renders no slot for an item without a drawing', () => {
    const markup: string = render([{ title: '가', line: '나' }]);
    expect(markup).not.toContain('h-75');
    expect(markup).toContain('aria-labelledby="list-heading"');
  });
});
