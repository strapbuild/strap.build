/**
 * Sends one inquiry to the endpoint and maps the answer to a form outcome.
 * The network, the clock and the timers are injected, so the timing rules can be tested without waiting.
 */
import { INQUIRY_ENDPOINT_PATH, type InquiryAnswer, type InquiryRequestBody, parseInquiryAnswer } from './inquiry-endpoint-contract';
import { type InquiryFieldErrors } from './validate-inquiry';

/** A send with no answer after this long, counted from the press, has failed. */
export const INQUIRY_SEND_TIMEOUT_MS = 30_000;

/** A send never goes earlier than this after the first keystroke in the form; it waits instead. */
export const INQUIRY_MIN_FILL_TIME_MS = 3000;

/** How a send ended, from the form's side: the screen state it leads to. */
export type InquirySendResult =
  { kind: 'sent' } | { kind: 'invalid'; fieldErrors: InquiryFieldErrors } | { kind: 'failed' } | { kind: 'refused' };

export type InquiryFetch = (url: string, init: RequestInit) => Promise<Response>;

export type SendInquiryDependencies = {
  fetch: InquiryFetch;
  /** Epoch milliseconds. */
  now: () => number;
  sleep: (milliseconds: number) => Promise<void>;
  /** Calls `onElapsed` once after `milliseconds`; the returned function cancels it. */
  startTimer: (milliseconds: number, onElapsed: () => void) => () => void;
};

export type SendInquiryInput = {
  body: InquiryRequestBody;
  firstKeystrokeAt: number | null;
  /** Aborts the send from outside, for example when the form goes away. */
  signal?: AbortSignal;
};

const FAILED: InquirySendResult = { kind: 'failed' };

/** Maps an answer by its outcome; an answer outside the contract is a failure. */
export function inquirySendResultOf(answer: InquiryAnswer | undefined): InquirySendResult {
  switch (answer?.outcome) {
    case 'sent':
      return { kind: 'sent' };
    case 'invalid':
      return { kind: 'invalid', fieldErrors: answer.fieldErrors };
    case 'too-many-sends':
      return { kind: 'refused' };
    default:
      return FAILED;
  }
}

/** Milliseconds still to wait so the send goes no earlier than the minimum fill time. */
export function inquiryFillTimeWait(firstKeystrokeAt: number | null, now: number): number {
  if (firstKeystrokeAt === null) return 0;
  return Math.max(0, firstKeystrokeAt + INQUIRY_MIN_FILL_TIME_MS - now);
}

function abortedPromise(signal: AbortSignal): Promise<InquirySendResult> {
  return new Promise((resolve: (result: InquirySendResult) => void): void => {
    if (signal.aborted) {
      resolve(FAILED);
      return;
    }
    signal.addEventListener('abort', (): void => resolve(FAILED), { once: true });
  });
}

async function waitAndPost(
  input: SendInquiryInput,
  dependencies: SendInquiryDependencies,
  signal: AbortSignal,
): Promise<InquirySendResult> {
  const wait: number = inquiryFillTimeWait(input.firstKeystrokeAt, dependencies.now());
  if (wait > 0) await dependencies.sleep(wait);
  if (signal.aborted) return FAILED;
  const response: Response = await dependencies.fetch(INQUIRY_ENDPOINT_PATH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input.body),
    credentials: 'same-origin',
    cache: 'no-store',
    signal,
  });
  const answer: unknown = await response.json();
  return inquirySendResultOf(parseInquiryAnswer(answer));
}

/**
 * Waits out the minimum fill time, posts the inquiry and reads the answer. Never throws: a network error,
 * an unreadable answer, an outside abort or the timeout all end as `failed`.
 */
export async function sendInquiry(input: SendInquiryInput, dependencies: SendInquiryDependencies): Promise<InquirySendResult> {
  const controller: AbortController = new AbortController();
  const abort = (): void => controller.abort();
  const cancelTimer: () => void = dependencies.startTimer(INQUIRY_SEND_TIMEOUT_MS, abort);
  input.signal?.addEventListener('abort', abort, { once: true });
  if (input.signal?.aborted === true) abort();
  try {
    const work: Promise<InquirySendResult> = waitAndPost(input, dependencies, controller.signal).catch((): InquirySendResult => FAILED);
    return await Promise.race([work, abortedPromise(controller.signal)]);
  } finally {
    cancelTimer();
    input.signal?.removeEventListener('abort', abort);
  }
}

/** The browser's network, clock and timers. */
export function browserSendInquiryDependencies(): SendInquiryDependencies {
  return {
    fetch: (url: string, init: RequestInit): Promise<Response> => window.fetch(url, init),
    now: (): number => Date.now(),
    sleep: (milliseconds: number): Promise<void> =>
      new Promise((resolve: () => void): void => {
        window.setTimeout(resolve, milliseconds);
      }),
    startTimer: (milliseconds: number, onElapsed: () => void): (() => void) => {
      const timer: number = window.setTimeout(onElapsed, milliseconds);
      return (): void => window.clearTimeout(timer);
    },
  };
}
