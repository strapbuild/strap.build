/**
 * Send marks and the per-source send limit, kept in a key-value store under keyed hashes only:
 * no field value and no plain source address is ever stored.
 */

/** The part of a key-value store binding this module uses. */
export type InquiryKeyValueStore = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options: { expirationTtl: number }): Promise<void>;
  delete(key: string): Promise<void>;
};

export type InquiryMarkRecord = 'sent' | 'pending' | 'none';

export const INQUIRY_MARK_PENDING_TTL_SECONDS = 60;
export const INQUIRY_MARK_SENT_TTL_SECONDS = 600;
export const INQUIRY_SEND_LIMIT_WINDOW_SECONDS = 600;
export const INQUIRY_SEND_LIMIT = 5;

const textEncoder: TextEncoder = new TextEncoder();

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (byte: number) => byte.toString(16).padStart(2, '0')).join('');
}

async function keyedHashHex(secret: string, data: string): Promise<string> {
  const key: CryptoKey = await crypto.subtle.importKey('raw', textEncoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
  ]);
  return toHex(await crypto.subtle.sign('HMAC', key, textEncoder.encode(data)));
}

export async function markKeyOf(secret: string, mark: string): Promise<string> {
  return `mark:${await keyedHashHex(secret, `mark:${mark}`)}`;
}

export async function sourceKeyOf(secret: string, sourceAddress: string): Promise<string> {
  return `source:${await keyedHashHex(secret, `source:${sourceAddress}`)}`;
}

export async function readMark(store: InquiryKeyValueStore, markKey: string): Promise<InquiryMarkRecord> {
  const value: string | null = await store.get(markKey);
  return value === 'sent' || value === 'pending' ? value : 'none';
}

export async function putMarkPending(store: InquiryKeyValueStore, markKey: string): Promise<void> {
  await store.put(markKey, 'pending', { expirationTtl: INQUIRY_MARK_PENDING_TTL_SECONDS });
}

export async function putMarkSent(store: InquiryKeyValueStore, markKey: string): Promise<void> {
  await store.put(markKey, 'sent', { expirationTtl: INQUIRY_MARK_SENT_TTL_SECONDS });
}

export async function deleteMark(store: InquiryKeyValueStore, markKey: string): Promise<void> {
  await store.delete(markKey);
}

function parseSendTimes(value: string | null): number[] {
  if (value === null) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((entry: unknown): entry is number => typeof entry === 'number') : [];
  } catch (_error) {
    return [];
  }
}

/** Epoch seconds of accepted sends from one source, ascending. */
export async function readSendTimes(store: InquiryKeyValueStore, sourceKey: string): Promise<number[]> {
  return parseSendTimes(await store.get(sourceKey));
}

function withinWindow(sendTimes: readonly number[], nowSeconds: number): number[] {
  return sendTimes.filter((time: number) => time > nowSeconds - INQUIRY_SEND_LIMIT_WINDOW_SECONDS);
}

export function isAtSendLimit(sendTimes: readonly number[], nowSeconds: number): boolean {
  return withinWindow(sendTimes, nowSeconds).length >= INQUIRY_SEND_LIMIT;
}

/** Drops entries at or older than the window start, then appends now. */
export function appendSendTime(sendTimes: readonly number[], nowSeconds: number): number[] {
  return [...withinWindow(sendTimes, nowSeconds), nowSeconds];
}

export async function writeSendTimes(store: InquiryKeyValueStore, sourceKey: string, sendTimes: readonly number[]): Promise<void> {
  await store.put(sourceKey, JSON.stringify(sendTimes), { expirationTtl: INQUIRY_SEND_LIMIT_WINDOW_SECONDS });
}
