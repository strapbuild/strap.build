import { describe, expect, it } from 'vitest';
import { clientsContent } from '../src/content/clients';

describe('clients content', () => {
  it('has the heading', () => {
    expect(clientsContent.heading).toBe('고객사');
  });

  it('lists exactly six clients in display order', () => {
    expect(clientsContent.entries).toHaveLength(6);
    expect(clientsContent.entries.map((entry) => entry.nameKo)).toEqual([
      '아이코닉스',
      '데이터타운',
      '코어볼트',
      '군인공제회',
      '국방부',
      'KB국민은행',
    ]);
  });

  it('shows every client by name, with no logo', () => {
    for (const entry of clientsContent.entries) {
      expect(entry.logo).toBeUndefined();
    }
  });
});
