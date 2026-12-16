/**
 * Keeps the typed inquiry in the tab's session storage, so it survives a reload, the privacy policy page
 * and a failed send, and is gone when the tab closes. The hidden field and the send mark are never kept.
 */
import { type InquiryFieldsInput, isInquiryOriginCode } from './validate-inquiry';

export const INQUIRY_DRAFT_STORAGE_KEY = 'strap-inquiry-draft';

export type InquiryDraftStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Reads a stored draft into the four field values; nothing for a missing or unreadable draft. */
export function parseInquiryDraft(text: string | null): InquiryFieldsInput | null {
  if (text === null) return null;
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord(value)) return null;
  const { name, contact, message, origin } = value;
  if (typeof name !== 'string' || typeof contact !== 'string' || typeof message !== 'string') return null;
  if (typeof origin !== 'string' || !isInquiryOriginCode(origin)) return null;
  return { name, contact, message, origin };
}

function isEmptyDraft(values: InquiryFieldsInput): boolean {
  return values.name === '' && values.contact === '' && values.message === '' && values.origin === '';
}

export function readInquiryDraft(storage: InquiryDraftStorage | null): InquiryFieldsInput | null {
  if (storage === null) return null;
  try {
    return parseInquiryDraft(storage.getItem(INQUIRY_DRAFT_STORAGE_KEY));
  } catch {
    return null;
  }
}

/** Stores the four field values; an all-empty form keeps no draft. Storage errors are ignored. */
export function saveInquiryDraft(storage: InquiryDraftStorage | null, values: InquiryFieldsInput): void {
  if (storage === null) return;
  try {
    if (isEmptyDraft(values)) {
      storage.removeItem(INQUIRY_DRAFT_STORAGE_KEY);
      return;
    }
    const draft: InquiryFieldsInput = { name: values.name, contact: values.contact, message: values.message, origin: values.origin };
    storage.setItem(INQUIRY_DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // A full or blocked storage only costs the draft.
  }
}

export function clearInquiryDraft(storage: InquiryDraftStorage | null): void {
  if (storage === null) return;
  try {
    storage.removeItem(INQUIRY_DRAFT_STORAGE_KEY);
  } catch {
    // A blocked storage holds no draft to clear.
  }
}

/** The tab's session storage, or nothing where the browser blocks it. */
export function browserInquiryDraftStorage(): InquiryDraftStorage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}
