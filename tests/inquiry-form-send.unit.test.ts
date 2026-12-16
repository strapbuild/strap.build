import { describe, expect, it } from 'vitest';
import { type InquiryAnswer, type InquiryRequestBody } from '../src/lib/inquiry-form/inquiry-endpoint-contract';
import {
  INQUIRY_SEND_TIMEOUT_MS,
  inquiryFillTimeWait,
  type InquirySendResult,
  inquirySendResultOf,
  sendInquiry,
  type SendInquiryDependencies,
} from '../src/lib/inquiry-form/send-inquiry';

const BODY: InquiryRequestBody = {
  name: '김민수',
  contact: 'kim@example.com',
  message: '앱 만들고 싶어요',
  origin: '',
  mark: '0b6f1c1e-6a3e-4b8e-9b55-0d1f8f0a9c11',
  website: '',
};

type Call = { url: string; init: RequestInit };

type FakeWorld = {
  dependencies: SendInquiryDependencies;
  calls: Call[];
  sleeps: number[];
  timers: { milliseconds: number; onElapsed: () => void; cancelled: boolean }[];
};

function fakeWorld(fetch: (call: Call) => Promise<Response>, now: number = 10_000): FakeWorld {
  const world: FakeWorld = {
    calls: [],
    sleeps: [],
    timers: [],
    dependencies: {
      fetch: (url: string, init: RequestInit): Promise<Response> => {
        const call: Call = { url, init };
        world.calls.push(call);
        return fetch(call);
      },
      now: (): number => now,
      sleep: (milliseconds: number): Promise<void> => {
        world.sleeps.push(milliseconds);
        return Promise.resolve();
      },
      startTimer: (milliseconds: number, onElapsed: () => void): (() => void) => {
        const timer = { milliseconds, onElapsed, cancelled: false };
        world.timers.push(timer);
        return (): void => {
          timer.cancelled = true;
        };
      },
    },
  };
  return world;
}

function answering(answer: unknown, status: number = 200): (call: Call) => Promise<Response> {
  return (): Promise<Response> =>
    Promise.resolve(new Response(JSON.stringify(answer), { status, headers: { 'Content-Type': 'application/json' } }));
}

/** A fetch that never answers until its signal aborts. */
function hanging(): (call: Call) => Promise<Response> {
  return ({ init }: Call): Promise<Response> =>
    new Promise((_resolve: (response: Response) => void, reject: (error: unknown) => void): void => {
      init.signal?.addEventListener('abort', (): void => reject(new DOMException('aborted', 'AbortError')));
    });
}

describe('inquirySendResultOf', () => {
  it.each<[InquiryAnswer | undefined, InquirySendResult['kind']]>([
    [{ outcome: 'sent' }, 'sent'],
    [{ outcome: 'too-many-sends' }, 'refused'],
    [{ outcome: 'refused-hidden-field' }, 'failed'],
    [{ outcome: 'in-progress' }, 'failed'],
    [{ outcome: 'failed' }, 'failed'],
    [{ outcome: 'malformed' }, 'failed'],
    [undefined, 'failed'],
  ])('maps %j to %s', (answer: InquiryAnswer | undefined, kind: InquirySendResult['kind']) => {
    expect(inquirySendResultOf(answer).kind).toBe(kind);
  });

  it('carries the field errors of an invalid answer', () => {
    expect(inquirySendResultOf({ outcome: 'invalid', fieldErrors: { contact: 'wrong-shape' } })).toEqual({
      kind: 'invalid',
      fieldErrors: { contact: 'wrong-shape' },
    });
  });
});

describe('inquiryFillTimeWait', () => {
  it('waits out the rest of three seconds from the first keystroke', () => {
    expect(inquiryFillTimeWait(10_000, 11_000)).toBe(2000);
    expect(inquiryFillTimeWait(10_000, 13_000)).toBe(0);
    expect(inquiryFillTimeWait(10_000, 20_000)).toBe(0);
    expect(inquiryFillTimeWait(null, 20_000)).toBe(0);
  });
});

describe('sendInquiry', () => {
  it('posts the body as JSON to the endpoint once and reads a sent answer', async () => {
    const world: FakeWorld = fakeWorld(answering({ outcome: 'sent' }));
    await expect(sendInquiry({ body: BODY, firstKeystrokeAt: 0 }, world.dependencies)).resolves.toEqual({ kind: 'sent' });
    expect(world.calls).toHaveLength(1);
    const [call] = world.calls;
    expect(call?.url).toBe('/api/inquiry');
    expect(call?.init.method).toBe('POST');
    expect(new Headers(call?.init.headers).get('Content-Type')).toBe('application/json');
    expect(JSON.parse(String(call?.init.body))).toEqual(BODY);
  });

  it('waits until three seconds after the first keystroke before posting', async () => {
    const world: FakeWorld = fakeWorld(answering({ outcome: 'sent' }), 10_500);
    await sendInquiry({ body: BODY, firstKeystrokeAt: 9000 }, world.dependencies);
    expect(world.sleeps).toEqual([1500]);
  });

  it('does not wait when three seconds have passed', async () => {
    const world: FakeWorld = fakeWorld(answering({ outcome: 'sent' }), 20_000);
    await sendInquiry({ body: BODY, firstKeystrokeAt: 9000 }, world.dependencies);
    expect(world.sleeps).toEqual([]);
  });

  it('reads the answer by its outcome whatever the status', async () => {
    const world: FakeWorld = fakeWorld(answering({ outcome: 'too-many-sends' }, 429));
    await expect(sendInquiry({ body: BODY, firstKeystrokeAt: null }, world.dependencies)).resolves.toEqual({ kind: 'refused' });
  });

  it('fails on an unreadable answer', async () => {
    const world: FakeWorld = fakeWorld((): Promise<Response> => Promise.resolve(new Response('<html>', { status: 502 })));
    await expect(sendInquiry({ body: BODY, firstKeystrokeAt: null }, world.dependencies)).resolves.toEqual({ kind: 'failed' });
  });

  it('fails on an answer outside the contract', async () => {
    const world: FakeWorld = fakeWorld(answering({ outcome: 'teapot' }));
    await expect(sendInquiry({ body: BODY, firstKeystrokeAt: null }, world.dependencies)).resolves.toEqual({ kind: 'failed' });
  });

  it('fails on a network error', async () => {
    const world: FakeWorld = fakeWorld((): Promise<Response> => Promise.reject(new TypeError('Failed to fetch')));
    await expect(sendInquiry({ body: BODY, firstKeystrokeAt: null }, world.dependencies)).resolves.toEqual({ kind: 'failed' });
  });

  it('starts a 30-second timer from the press and cancels it when the answer comes', async () => {
    const world: FakeWorld = fakeWorld(answering({ outcome: 'sent' }));
    await sendInquiry({ body: BODY, firstKeystrokeAt: null }, world.dependencies);
    expect(world.timers).toHaveLength(1);
    expect(world.timers[0]?.milliseconds).toBe(INQUIRY_SEND_TIMEOUT_MS);
    expect(world.timers[0]?.cancelled).toBe(true);
  });

  it('fails and aborts the request when the timer elapses', async () => {
    const world: FakeWorld = fakeWorld(hanging());
    const pending: Promise<InquirySendResult> = sendInquiry({ body: BODY, firstKeystrokeAt: null }, world.dependencies);
    await Promise.resolve();
    world.timers[0]?.onElapsed();
    await expect(pending).resolves.toEqual({ kind: 'failed' });
    expect(world.calls[0]?.init.signal?.aborted).toBe(true);
  });

  it('fails when the timer elapses during the three-second wait, without posting', async () => {
    const world: FakeWorld = fakeWorld(answering({ outcome: 'sent' }), 10_000);
    let release: () => void = (): void => undefined;
    world.dependencies.sleep = (): Promise<void> =>
      new Promise((resolve: () => void): void => {
        release = resolve;
      });
    const pending: Promise<InquirySendResult> = sendInquiry({ body: BODY, firstKeystrokeAt: 9000 }, world.dependencies);
    world.timers[0]?.onElapsed();
    release();
    await expect(pending).resolves.toEqual({ kind: 'failed' });
    expect(world.calls).toHaveLength(0);
  });

  it('fails when aborted from outside', async () => {
    const world: FakeWorld = fakeWorld(hanging());
    const controller: AbortController = new AbortController();
    const pending: Promise<InquirySendResult> = sendInquiry(
      { body: BODY, firstKeystrokeAt: null, signal: controller.signal },
      world.dependencies,
    );
    controller.abort();
    await expect(pending).resolves.toEqual({ kind: 'failed' });
    expect(world.timers[0]?.cancelled).toBe(true);
  });
});
