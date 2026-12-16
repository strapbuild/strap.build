import { describe, expect, it } from 'vitest';
import {
  clearInquiryDraft,
  INQUIRY_DRAFT_STORAGE_KEY,
  type InquiryDraftStorage,
  parseInquiryDraft,
  readInquiryDraft,
  saveInquiryDraft,
} from '../src/lib/inquiry-form/inquiry-draft';
import { type InquiryFieldsInput } from '../src/lib/inquiry-form/validate-inquiry';

type MemoryStorage = InquiryDraftStorage & { items: Map<string, string> };

function memoryStorage(initial: Record<string, string> = {}): MemoryStorage {
  const items: Map<string, string> = new Map(Object.entries(initial));
  return {
    items,
    getItem: (key: string): string | null => items.get(key) ?? null,
    setItem: (key: string, value: string): void => {
      items.set(key, value);
    },
    removeItem: (key: string): void => {
      items.delete(key);
    },
  };
}

function throwingStorage(): InquiryDraftStorage {
  const fail = (): never => {
    throw new Error('blocked');
  };
  return { getItem: fail, setItem: fail, removeItem: fail };
}

const DRAFT: InquiryFieldsInput = { name: '김민수', contact: '010-1234-5678', message: '앱 만들고 싶어요', origin: 'wishket' };

describe('inquiry draft', () => {
  it('round-trips the four field values under the draft key', () => {
    const storage: MemoryStorage = memoryStorage();
    saveInquiryDraft(storage, DRAFT);
    expect([...storage.items.keys()]).toEqual([INQUIRY_DRAFT_STORAGE_KEY]);
    expect(readInquiryDraft(storage)).toEqual(DRAFT);
  });

  it('never stores anything beyond the four field values', () => {
    const storage: MemoryStorage = memoryStorage();
    saveInquiryDraft(storage, { ...DRAFT, website: 'bot', mark: 'x' } as InquiryFieldsInput);
    expect(JSON.parse(storage.items.get(INQUIRY_DRAFT_STORAGE_KEY) ?? '{}')).toEqual(DRAFT);
  });

  it('keeps no draft for an all-empty form', () => {
    const storage: MemoryStorage = memoryStorage();
    saveInquiryDraft(storage, DRAFT);
    saveInquiryDraft(storage, { name: '', contact: '', message: '', origin: '' });
    expect(storage.items.size).toBe(0);
  });

  it('clears the draft', () => {
    const storage: MemoryStorage = memoryStorage();
    saveInquiryDraft(storage, DRAFT);
    clearInquiryDraft(storage);
    expect(readInquiryDraft(storage)).toBeNull();
  });

  it.each([
    ['nothing stored', null],
    ['not JSON', '{'],
    ['an array', '[]'],
    ['a missing field', JSON.stringify({ name: 'a', contact: 'b', message: 'c' })],
    ['a non-string field', JSON.stringify({ ...DRAFT, name: 1 })],
    ['an unknown origin', JSON.stringify({ ...DRAFT, origin: 'elsewhere-else' })],
  ])('reads nothing from %s', (_label: string, text: string | null) => {
    expect(parseInquiryDraft(text)).toBeNull();
  });

  it('accepts an empty origin', () => {
    expect(parseInquiryDraft(JSON.stringify({ ...DRAFT, origin: '' }))).toEqual({ ...DRAFT, origin: '' });
  });

  it('swallows storage errors and missing storage', () => {
    expect(readInquiryDraft(throwingStorage())).toBeNull();
    expect(() => saveInquiryDraft(throwingStorage(), DRAFT)).not.toThrow();
    expect(() => clearInquiryDraft(throwingStorage())).not.toThrow();
    expect(readInquiryDraft(null)).toBeNull();
    expect(() => saveInquiryDraft(null, DRAFT)).not.toThrow();
  });
});
