/**
 * Receives one inquiry: refuses malformed requests, checks the fields again, recognises a repeat of one send,
 * applies the per-source send limit and sends the mail. Store, mail sender, clock, sleep and log are injected.
 * Logs one JSON line per request, holding codes only: never a field value, the mark, a key hash,
 * the source address, a header, the body, the mail-service response body or an exception message.
 */
import { type InquiryAnswer, type InquiryRequestBody, INQUIRY_MARK_PATTERN } from '../inquiry-form/inquiry-endpoint-contract';
import { isInquiryOriginCode, type NormalisedInquiry, validateInquiry, type ValidateInquiryResult } from '../inquiry-form/validate-inquiry';
import { composeInquiryMail } from './compose-inquiry-mail';
import {
  appendSendTime,
  deleteMark,
  type InquiryKeyValueStore,
  type InquiryMarkRecord,
  isAtSendLimit,
  markKeyOf,
  putMarkPending,
  putMarkSent,
  readMark,
  readSendTimes,
  sourceKeyOf,
  writeSendTimes,
} from './inquiry-mark-and-limit-store';
import { type InquiryMailSender, type InquiryMailSendResult } from './send-inquiry-mail';

export const INQUIRY_MAX_BODY_BYTES = 32_768;
/** The store allows one write a second to one key; the second write to a mark waits out the rest. */
export const INQUIRY_MARK_WRITE_SPACING_MS = 1000;

/** Settings as the platform hands them over; each is checked before use. */
export type InquiryEndpointEnv = {
  INQUIRY_MARKS?: unknown;
  CF_EMAIL_TOKEN?: unknown;
  MARK_HMAC_KEY?: unknown;
  CF_ACCOUNT_ID?: unknown;
};

export type InquiryHandlerDependencies = {
  sendMail: InquiryMailSender;
  /** Epoch milliseconds. */
  now: () => number;
  sleep: (milliseconds: number) => Promise<void>;
  log: (line: string) => void;
};

type StoreFault = { step: string; errorName: string };

type InquiryLogFields = {
  reason?: string;
  mailStatus?: number;
  mailErrorCodes?: number[];
  mailFailure?: string;
  errorName?: string;
  missingSettings?: string[];
};

type InquiryReply = { status: number; answer: InquiryAnswer; log: InquiryLogFields };

type InquirySettings = { store: InquiryKeyValueStore; emailToken: string; markHmacKey: string; accountId: string };

type ParsedInquiryRequest = { ok: true; body: InquiryRequestBody } | { ok: false; reply: InquiryReply };

/** Only the exception's name, never its message. */
function errorNameOf(error: unknown): string {
  const name: unknown = typeof error === 'object' && error !== null ? (error as { name?: unknown }).name : undefined;
  return typeof name === 'string' ? name : 'unknown';
}

function malformed(status: number, reason: string): InquiryReply {
  return { status, answer: { outcome: 'malformed' }, log: { reason } };
}

function isJsonContentType(value: string | null): boolean {
  return (value ?? '').split(';')[0]?.trim().toLowerCase() === 'application/json';
}

/** Method, origin, content type and declared size: checks that need no body. */
function refuseBeforeBody(request: Request): InquiryReply | undefined {
  if (request.method !== 'POST') return malformed(405, 'method');
  if (request.headers.get('Origin') !== new URL(request.url).origin) return malformed(403, 'origin');
  if (!isJsonContentType(request.headers.get('Content-Type'))) return malformed(415, 'content-type');
  const declaredLength: string | null = request.headers.get('Content-Length');
  if (declaredLength !== null && Number(declaredLength) > INQUIRY_MAX_BODY_BYTES) return malformed(413, 'too-large');
  return undefined;
}

/** Reads at most the size limit; `undefined` once the body passes it. */
async function readLimitedBody(request: Request): Promise<Uint8Array | undefined> {
  if (request.body === null) return new Uint8Array(0);
  const reader: ReadableStreamDefaultReader<Uint8Array> = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > INQUIRY_MAX_BODY_BYTES) {
      await reader.cancel();
      return undefined;
    }
    chunks.push(value);
  }
  const bytes: Uint8Array = new Uint8Array(total);
  chunks.reduce((offset: number, chunk: Uint8Array) => {
    bytes.set(chunk, offset);
    return offset + chunk.byteLength;
  }, 0);
  return bytes;
}

function parseJson(bytes: Uint8Array): unknown {
  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  } catch (_error) {
    return undefined;
  }
}

const BODY_MEMBERS = ['name', 'contact', 'message', 'origin', 'mark', 'website'] as const;

/** Reads only the six known members; any other member is ignored. */
function toRequestBody(value: unknown): InquiryRequestBody | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined;
  const record: Record<string, unknown> = value as Record<string, unknown>;
  if (!BODY_MEMBERS.every((member) => typeof record[member] === 'string')) return undefined;
  const body: InquiryRequestBody = {
    name: record.name as string,
    contact: record.contact as string,
    message: record.message as string,
    origin: record.origin as string,
    mark: record.mark as string,
    website: record.website as string,
  };
  return isInquiryOriginCode(body.origin) && INQUIRY_MARK_PATTERN.test(body.mark) ? body : undefined;
}

async function parseInquiryRequest(request: Request): Promise<ParsedInquiryRequest> {
  const refusal: InquiryReply | undefined = refuseBeforeBody(request);
  if (refusal !== undefined) return { ok: false, reply: refusal };
  const bytes: Uint8Array | undefined = await readLimitedBody(request);
  if (bytes === undefined) return { ok: false, reply: malformed(413, 'too-large') };
  const body: InquiryRequestBody | undefined = toRequestBody(parseJson(bytes));
  return body === undefined ? { ok: false, reply: malformed(400, 'shape') } : { ok: true, body };
}

function isFilledText(value: unknown): value is string {
  return typeof value === 'string' && value !== '';
}

function isKeyValueStore(value: unknown): value is InquiryKeyValueStore {
  if (typeof value !== 'object' || value === null) return false;
  const store: Record<string, unknown> = value as Record<string, unknown>;
  return typeof store.get === 'function' && typeof store.put === 'function' && typeof store.delete === 'function';
}

function readSettings(env: InquiryEndpointEnv): { ok: true; settings: InquirySettings } | { ok: false; missing: string[] } {
  const { INQUIRY_MARKS, CF_EMAIL_TOKEN, MARK_HMAC_KEY, CF_ACCOUNT_ID } = env;
  if (isKeyValueStore(INQUIRY_MARKS) && isFilledText(CF_EMAIL_TOKEN) && isFilledText(MARK_HMAC_KEY) && isFilledText(CF_ACCOUNT_ID)) {
    return {
      ok: true,
      settings: { store: INQUIRY_MARKS, emailToken: CF_EMAIL_TOKEN, markHmacKey: MARK_HMAC_KEY, accountId: CF_ACCOUNT_ID },
    };
  }
  const missing: string[] = [
    ...(isKeyValueStore(INQUIRY_MARKS) ? [] : ['INQUIRY_MARKS']),
    ...(isFilledText(CF_EMAIL_TOKEN) ? [] : ['CF_EMAIL_TOKEN']),
    ...(isFilledText(MARK_HMAC_KEY) ? [] : ['MARK_HMAC_KEY']),
    ...(isFilledText(CF_ACCOUNT_ID) ? [] : ['CF_ACCOUNT_ID']),
  ];
  return { ok: false, missing };
}

/** A store error is recorded by step name and treated as no record: the send goes on. */
async function guardStore<Value>(faults: StoreFault[], step: string, action: () => Promise<Value>, fallback: Value): Promise<Value> {
  try {
    return await action();
  } catch (error) {
    faults.push({ step, errorName: errorNameOf(error) });
    return fallback;
  }
}

function failedSendLog(result: Exclude<InquiryMailSendResult, { accepted: true }>): InquiryLogFields {
  if (result.failure === 'not-accepted') {
    return { reason: 'mail-not-accepted', mailStatus: result.status, mailErrorCodes: result.errorCodes };
  }
  return { reason: 'mail-not-accepted', mailFailure: result.failure, errorName: result.errorName };
}

const toSeconds = (epochMs: number): number => Math.floor(epochMs / 1000);

/** Steps 5 to 9: mark lookup, send limit, pending mark, mail, then the outcome written back. */
async function sendOnce(
  inquiry: NormalisedInquiry,
  mark: string,
  sourceAddress: string,
  settings: InquirySettings,
  deps: InquiryHandlerDependencies,
  faults: StoreFault[],
): Promise<InquiryReply> {
  const { store } = settings;
  const markKey: string = await markKeyOf(settings.markHmacKey, mark);
  const sourceKey: string = await sourceKeyOf(settings.markHmacKey, sourceAddress);

  const markRecord: InquiryMarkRecord = await guardStore(faults, 'mark-read', () => readMark(store, markKey), 'none');
  if (markRecord === 'sent') return { status: 200, answer: { outcome: 'sent' }, log: { reason: 'repeat' } };
  if (markRecord === 'pending') return { status: 409, answer: { outcome: 'in-progress' }, log: {} };

  const sendTimes: number[] = await guardStore(faults, 'limit-read', () => readSendTimes(store, sourceKey), []);
  if (isAtSendLimit(sendTimes, toSeconds(deps.now()))) return { status: 429, answer: { outcome: 'too-many-sends' }, log: {} };

  const pendingWritten: boolean = await guardStore(
    faults,
    'mark-pending-write',
    () => putMarkPending(store, markKey).then(() => true),
    false,
  );
  const pendingWrittenAt: number = deps.now();

  const result: InquiryMailSendResult = await deps.sendMail(composeInquiryMail(inquiry, deps.now()), {
    accountId: settings.accountId,
    token: settings.emailToken,
  });

  const sincePending: number = deps.now() - pendingWrittenAt;
  if (pendingWritten && sincePending < INQUIRY_MARK_WRITE_SPACING_MS) await deps.sleep(INQUIRY_MARK_WRITE_SPACING_MS - sincePending);

  if (!result.accepted) {
    await guardStore(faults, 'mark-delete', () => deleteMark(store, markKey), undefined);
    return { status: 502, answer: { outcome: 'failed' }, log: failedSendLog(result) };
  }
  await guardStore(faults, 'mark-sent-write', () => putMarkSent(store, markKey), undefined);
  const updatedSendTimes: number[] = appendSendTime(sendTimes, toSeconds(deps.now()));
  await guardStore(faults, 'limit-write', () => writeSendTimes(store, sourceKey, updatedSendTimes), undefined);
  return { status: 200, answer: { outcome: 'sent' }, log: { mailStatus: result.status } };
}

async function replyToInquiry(
  request: Request,
  env: InquiryEndpointEnv,
  deps: InquiryHandlerDependencies,
  faults: StoreFault[],
): Promise<InquiryReply> {
  const parsed: ParsedInquiryRequest = await parseInquiryRequest(request);
  if (!parsed.ok) return parsed.reply;
  const { body } = parsed;
  if (body.website.trim() !== '') return { status: 403, answer: { outcome: 'refused-hidden-field' }, log: { reason: 'hidden-field' } };

  const origin: string = body.origin;
  const checked: ValidateInquiryResult = validateInquiry({
    name: body.name,
    contact: body.contact,
    message: body.message,
    origin: isInquiryOriginCode(origin) ? origin : '',
  });
  if (!checked.ok) return { status: 422, answer: { outcome: 'invalid', fieldErrors: checked.fieldErrors }, log: { reason: 'invalid' } };

  const read: ReturnType<typeof readSettings> = readSettings(env);
  if (!read.ok) return { status: 500, answer: { outcome: 'failed' }, log: { reason: 'config-missing', missingSettings: read.missing } };

  const sourceAddress: string = request.headers.get('CF-Connecting-IP') || 'unknown';
  return sendOnce(checked.inquiry, body.mark, sourceAddress, read.settings, deps, faults);
}

function toResponse(reply: InquiryReply): Response {
  const headers: Headers = new Headers({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  if (reply.status === 405) headers.set('Allow', 'POST');
  return new Response(JSON.stringify(reply.answer), { status: reply.status, headers });
}

export async function handleInquiryRequest(request: Request, env: InquiryEndpointEnv, deps: InquiryHandlerDependencies): Promise<Response> {
  const faults: StoreFault[] = [];
  const reply: InquiryReply = await replyToInquiry(request, env, deps, faults).catch((error: unknown): InquiryReply => ({
    status: 500,
    answer: { outcome: 'failed' },
    log: { reason: 'unexpected', errorName: errorNameOf(error) },
  }));
  deps.log(JSON.stringify({ outcome: reply.answer.outcome, ...reply.log, ...(faults.length > 0 ? { storeFaults: faults } : {}) }));
  return toResponse(reply);
}
