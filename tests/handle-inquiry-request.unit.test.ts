import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import { handleInquiryRequest, type InquiryEndpointEnv } from '../src/lib/inquiry-endpoint/handle-inquiry-request';
import { type InquiryKeyValueStore, markKeyOf, sourceKeyOf } from '../src/lib/inquiry-endpoint/inquiry-mark-and-limit-store';
import { createInquiryMailSender, INQUIRY_MAIL_TIMEOUT_MS, type InquiryMailFetch } from '../src/lib/inquiry-endpoint/send-inquiry-mail';

const SITE = 'https://strap.build';
const SOURCE = '203.0.113.7';
const HMAC_KEY = 'a'.repeat(64);
const MARK = '3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e';
const VALID_BODY = {
  name: '김민수',
  contact: 'kim@example.com',
  message: '앱 만들고 싶어요',
  origin: 'acquaintance',
  mark: MARK,
  website: '',
};
const START_MS: number = Date.UTC(2026, 11, 16, 6, 0);

/** In-memory store: honours TTL by the test clock and refuses a second write to one key within 1 s. */
function createMemoryStore(clock: { ms: number }) {
  const entries = new Map<string, { value: string; expiresAt: number }>();
  const lastWriteAt = new Map<string, number>();
  const calls = { get: 0, put: 0, delete: 0 };
  const failing = { reads: false };
  const recordWrite = (key: string): void => {
    const last: number | undefined = lastWriteAt.get(key);
    if (last !== undefined && clock.ms - last < 1000) throw new Error('second write to one key within 1 s');
    lastWriteAt.set(key, clock.ms);
  };
  const read = (key: string): string | undefined => {
    const entry = entries.get(key);
    return entry !== undefined && entry.expiresAt > clock.ms ? entry.value : undefined;
  };
  const store: InquiryKeyValueStore = {
    get: async (key) => {
      calls.get += 1;
      if (failing.reads) throw new Error('SENTINEL-STORE-ERROR');
      return read(key) ?? null;
    },
    put: async (key, value, { expirationTtl }) => {
      calls.put += 1;
      expect(expirationTtl).toBeGreaterThanOrEqual(60);
      recordWrite(key);
      entries.set(key, { value, expiresAt: clock.ms + expirationTtl * 1000 });
    },
    delete: async (key) => {
      calls.delete += 1;
      recordWrite(key);
      entries.delete(key);
    },
  };
  return { store, calls, failing, entries, read };
}

const acceptedResponse = (): Response =>
  Response.json({
    success: true,
    errors: [],
    messages: [],
    result: { delivered: ['contact@strap.build'], queued: [], permanent_bounces: [] },
  });

let clock: { ms: number };
let memory: ReturnType<typeof createMemoryStore>;
let env: InquiryEndpointEnv;
let fetchMail: Mock<InquiryMailFetch>;
let log: Mock<(line: string) => void>;
let sleep: Mock<(milliseconds: number) => Promise<void>>;
let mailTimeoutMs: number;

beforeEach(() => {
  clock = { ms: START_MS };
  memory = createMemoryStore(clock);
  env = { INQUIRY_MARKS: memory.store, CF_EMAIL_TOKEN: 'token-1', MARK_HMAC_KEY: HMAC_KEY, CF_ACCOUNT_ID: 'account-1' };
  fetchMail = vi.fn<InquiryMailFetch>(async () => acceptedResponse());
  log = vi.fn<(line: string) => void>();
  sleep = vi.fn(async (milliseconds: number): Promise<void> => void (clock.ms += milliseconds));
  mailTimeoutMs = INQUIRY_MAIL_TIMEOUT_MS;
});

type RequestOptions = { method?: string; headers?: Record<string, string | undefined>; rawBody?: BodyInit };

function inquiryRequest(body: unknown = VALID_BODY, options: RequestOptions = {}): Request {
  const method: string = options.method ?? 'POST';
  const allHeaders = { Origin: SITE, 'Content-Type': 'application/json', 'CF-Connecting-IP': SOURCE, ...options.headers };
  const definedHeaders = Object.entries(allHeaders).filter((entry): entry is [string, string] => entry[1] !== undefined);
  const sentBody: BodyInit | undefined = method === 'GET' ? undefined : (options.rawBody ?? JSON.stringify(body));
  return new Request(`${SITE}/api/inquiry`, { method, headers: definedHeaders, body: sentBody, duplex: 'half' } as RequestInit);
}

async function send(request: Request = inquiryRequest()): Promise<{ status: number; answer: unknown; response: Response }> {
  const sendMail = createInquiryMailSender(fetchMail, mailTimeoutMs);
  const response: Response = await handleInquiryRequest(request, env, { sendMail, now: () => clock.ms, sleep, log });
  return { status: response.status, answer: await response.json(), response };
}

const lastLog = (): Record<string, unknown> => JSON.parse(log.mock.calls.at(-1)?.[0] ?? '{}');
const sourceTimes = async (): Promise<number[]> => JSON.parse(memory.read(await sourceKeyOf(HMAC_KEY, SOURCE)) ?? '[]');
const noStoreCall = (): void => expect(memory.calls).toEqual({ get: 0, put: 0, delete: 0 });

describe('handleInquiryRequest refusals before any work', () => {
  const bigBody: string = JSON.stringify({ ...VALID_BODY, message: '가'.repeat(11_000) });
  const cases: readonly [string, number, Request][] = [
    ['GET', 405, inquiryRequest(VALID_BODY, { method: 'GET' })],
    ['PUT', 405, inquiryRequest(VALID_BODY, { method: 'PUT' })],
    ['no Origin', 403, inquiryRequest(VALID_BODY, { headers: { Origin: undefined } })],
    ['another Origin', 403, inquiryRequest(VALID_BODY, { headers: { Origin: 'https://example.com' } })],
    ['text/plain', 415, inquiryRequest(VALID_BODY, { headers: { 'Content-Type': 'text/plain' } })],
    ['no content type', 415, inquiryRequest(VALID_BODY, { headers: { 'Content-Type': undefined } })],
    ['declared length over the limit', 413, inquiryRequest(VALID_BODY, { headers: { 'Content-Length': '32769' } })],
    ['read body over the limit', 413, inquiryRequest(undefined, { rawBody: bigBody })],
    ['not JSON', 400, inquiryRequest(undefined, { rawBody: '{"name":' })],
    ['an array', 400, inquiryRequest([VALID_BODY])],
    ['a member missing', 400, inquiryRequest({ ...VALID_BODY, website: undefined })],
    ['a member not a string', 400, inquiryRequest({ ...VALID_BODY, contact: 1234 })],
    ['an origin outside the codes', 400, inquiryRequest({ ...VALID_BODY, origin: 'facebook' })],
    ['an uppercase mark', 400, inquiryRequest({ ...VALID_BODY, mark: MARK.toUpperCase() })],
    ['a mark not UUID v4', 400, inquiryRequest({ ...VALID_BODY, mark: '3f2b8c1e-4d5a-1b6c-8d7e-9f0a1b2c3d4e' })],
  ];

  it.each(cases)('answers %s with %i malformed, no store or mail call', async (_label, status, request) => {
    const { answer, response } = await send(request);
    expect([response.status, answer]).toEqual([status, { outcome: 'malformed' }]);
    if (status === 405) expect(response.headers.get('Allow')).toBe('POST');
    noStoreCall();
    expect(fetchMail).not.toHaveBeenCalled();
    expect(log).toHaveBeenCalledTimes(1);
  });

  it('accepts the media type in any case with parameters, and ignores an extra member', async () => {
    const request: Request = inquiryRequest(
      { ...VALID_BODY, extra: 'x' },
      { headers: { 'Content-Type': 'Application/JSON; charset=UTF-8' } },
    );
    expect(await send(request)).toMatchObject({ status: 200, answer: { outcome: 'sent' } });
  });
});

describe('handleInquiryRequest checks', () => {
  it('refuses a filled hidden field with 403 before the field checks, writing nothing', async () => {
    const { status, answer } = await send(inquiryRequest({ ...VALID_BODY, name: '', website: ' https://spam.example ' }));
    expect([status, answer]).toEqual([403, { outcome: 'refused-hidden-field' }]);
    noStoreCall();
    expect(fetchMail).not.toHaveBeenCalled();
  });

  it('treats a hidden field of spaces as empty', async () => {
    expect(await send(inquiryRequest({ ...VALID_BODY, website: '   ' }))).toMatchObject({ status: 200 });
  });

  it('answers invalid fields with 422 and their codes, writing nothing', async () => {
    const { status, answer } = await send(inquiryRequest({ ...VALID_BODY, name: '', contact: 'kim@example', message: '짧아' }));
    expect([status, answer]).toEqual([
      422,
      { outcome: 'invalid', fieldErrors: { name: 'required', contact: 'wrong-shape', message: 'too-short' } },
    ]);
    expect(memory.calls.put + memory.calls.delete).toBe(0);
    expect(fetchMail).not.toHaveBeenCalled();
  });

  it.each(['INQUIRY_MARKS', 'CF_EMAIL_TOKEN', 'MARK_HMAC_KEY', 'CF_ACCOUNT_ID'] as const)(
    'answers 500 failed without a mail call when %s is missing, naming it in the log',
    async (name) => {
      env = { ...env, [name]: name === 'INQUIRY_MARKS' ? undefined : '' };
      expect(await send()).toMatchObject({ status: 500, answer: { outcome: 'failed' } });
      expect(fetchMail).not.toHaveBeenCalled();
      noStoreCall();
      expect(lastLog()).toEqual({ outcome: 'failed', reason: 'config-missing', missingSettings: [name] });
    },
  );
});

describe('handleInquiryRequest sending', () => {
  it('sends one mail and answers 200 sent with no-store and no cookie', async () => {
    const { status, answer, response } = await send();
    expect([status, answer]).toEqual([200, { outcome: 'sent' }]);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(response.headers.get('Content-Type')).toBe('application/json; charset=utf-8');
    expect(response.headers.get('Set-Cookie')).toBeNull();
    expect(response.headers.get('Access-Control-Allow-Origin')).toBeNull();
    expect(fetchMail).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMail.mock.calls[0] ?? [];
    expect(url).toBe('https://api.cloudflare.com/client/v4/accounts/account-1/email/sending/send');
    expect(init?.headers).toEqual({ Authorization: 'Bearer token-1', 'Content-Type': 'application/json' });
    expect(init?.signal).toBeInstanceOf(AbortSignal);
    expect(Object.keys(JSON.parse(String(init?.body))).sort()).toEqual(['from', 'reply_to', 'subject', 'text', 'to']);
    expect(memory.read(await markKeyOf(HMAC_KEY, MARK))).toBe('sent');
    expect(await sourceTimes()).toEqual([START_MS / 1000 + 1]);
    expect(sleep).toHaveBeenCalledWith(1000);
  });

  it('answers a repeat of a sent mark with sent and no second mail, without counting it', async () => {
    expect((await send()).answer).toEqual({ outcome: 'sent' });
    clock.ms += 2000;
    const { status, answer } = await send();
    expect([status, answer]).toEqual([200, { outcome: 'sent' }]);
    expect(fetchMail).toHaveBeenCalledTimes(1);
    expect(await sourceTimes()).toHaveLength(1);
  });

  it('answers 409 in-progress with no mail while the mark is pending', async () => {
    await memory.store.put(await markKeyOf(HMAC_KEY, MARK), 'pending', { expirationTtl: 60 });
    clock.ms += 2000;
    expect(await send()).toMatchObject({ status: 409, answer: { outcome: 'in-progress' } });
    expect(fetchMail).not.toHaveBeenCalled();
  });

  it('refuses the 6th accepted send from one source in 10 minutes, and lets one through after 600 s', async () => {
    const marks: string[] = ['1', '2', '3', '4', '5', '6', '7'].map((digit) => MARK.replace(/e$/, digit));
    for (const mark of marks.slice(0, 5)) {
      expect((await send(inquiryRequest({ ...VALID_BODY, mark }))).status).toBe(200);
      clock.ms += 2000;
    }
    expect(await send(inquiryRequest({ ...VALID_BODY, mark: marks[5] }))).toMatchObject({
      status: 429,
      answer: { outcome: 'too-many-sends' },
    });
    expect(fetchMail).toHaveBeenCalledTimes(5);
    clock.ms = START_MS + 1000 + 600_000;
    expect(await send(inquiryRequest({ ...VALID_BODY, mark: marks[6] }))).toMatchObject({ status: 200, answer: { outcome: 'sent' } });
    expect(fetchMail).toHaveBeenCalledTimes(6);
  });

  it('answers 502 failed on a 503, then sends on a retry with the same mark, counting only the accepted send', async () => {
    fetchMail.mockResolvedValueOnce(Response.json({ success: false, errors: [{ code: 10_500, message: 'down' }] }, { status: 503 }));
    expect(await send()).toMatchObject({ status: 502, answer: { outcome: 'failed' } });
    expect(memory.read(await markKeyOf(HMAC_KEY, MARK))).toBeUndefined();
    expect(lastLog()).toEqual({ outcome: 'failed', reason: 'mail-not-accepted', mailStatus: 503, mailErrorCodes: [10_500] });
    clock.ms += 5000;
    expect(await send()).toMatchObject({ status: 200, answer: { outcome: 'sent' } });
    expect(fetchMail).toHaveBeenCalledTimes(2);
    expect(await sourceTimes()).toHaveLength(1);
  });

  it('answers 502 failed and removes the mark when the mail call passes its time limit', async () => {
    expect(INQUIRY_MAIL_TIMEOUT_MS).toBe(10_000);
    mailTimeoutMs = 20;
    fetchMail.mockImplementationOnce(
      (_url, init) => new Promise((_resolve, reject) => init.signal?.addEventListener('abort', () => reject(init.signal?.reason))),
    );
    expect(await send()).toMatchObject({ status: 502, answer: { outcome: 'failed' } });
    expect(memory.read(await markKeyOf(HMAC_KEY, MARK))).toBeUndefined();
    expect(lastLog()).toMatchObject({ outcome: 'failed', mailFailure: 'timeout', errorName: 'TimeoutError' });
  });

  it('still sends when the store throws on read, logging the step', async () => {
    memory.failing.reads = true;
    expect(await send()).toMatchObject({ status: 200, answer: { outcome: 'sent' } });
    expect(fetchMail).toHaveBeenCalledTimes(1);
    expect(lastLog().storeFaults).toEqual([
      { step: 'mark-read', errorName: 'Error' },
      { step: 'limit-read', errorName: 'Error' },
    ]);
  });
});

describe('handleInquiryRequest privacy', () => {
  const SENTINEL = 'SENTINEL7F3A';
  const sentinelBody = {
    name: `${SENTINEL} 이름`,
    contact: `${SENTINEL.toLowerCase()}@example.com`,
    message: `${SENTINEL} 문의 내용입니다`,
    origin: 'elsewhere',
    mark: MARK,
    website: '',
  };

  it('never logs or stores a field value, the mark, the source address or a key hash, whatever the outcome', async () => {
    await send(inquiryRequest(sentinelBody));
    clock.ms += 2000;
    await send(inquiryRequest({ ...sentinelBody, message: SENTINEL.slice(0, 3) }));
    await send(inquiryRequest({ ...sentinelBody, website: SENTINEL }));
    await send(inquiryRequest({ ...sentinelBody, origin: SENTINEL }));
    fetchMail.mockResolvedValueOnce(Response.json({ success: false, errors: [{ code: 1, message: SENTINEL }] }, { status: 400 }));
    await send(inquiryRequest({ ...sentinelBody, mark: MARK.replace(/e$/, '1') }));
    fetchMail.mockRejectedValueOnce(new TypeError(SENTINEL));
    clock.ms += 2000;
    await send(inquiryRequest({ ...sentinelBody, mark: MARK.replace(/e$/, '2') }));
    memory.failing.reads = true;
    await send(inquiryRequest({ ...sentinelBody, mark: MARK.replace(/e$/, '3') }));

    const markHash: string = (await markKeyOf(HMAC_KEY, MARK)).slice('mark:'.length);
    const sourceHash: string = (await sourceKeyOf(HMAC_KEY, SOURCE)).slice('source:'.length);
    const forbidden: string[] = [SENTINEL, SENTINEL.toLowerCase(), MARK, MARK.slice(0, 8), SOURCE, markHash, sourceHash, HMAC_KEY];
    expect(log).toHaveBeenCalledTimes(7);
    const logged: string = log.mock.calls.map(([line]) => line).join('\n');
    forbidden.forEach((value) => expect(logged).not.toContain(value));
    const stored: string = [...memory.entries].map(([key, entry]) => `${key} ${entry.value}`).join('\n');
    [SENTINEL, SENTINEL.toLowerCase(), MARK, SOURCE].forEach((value) => expect(stored).not.toContain(value));
  });
});
