/**
 * Sends the inquiry mail through the Cloudflare Email Sending REST call and decides whether it was accepted.
 */
import { type InquiryMail } from './compose-inquiry-mail';

export const INQUIRY_MAIL_TIMEOUT_MS = 10_000;

export type InquiryMailCredentials = { accountId: string; token: string };

/** Only status codes, numeric error codes and an exception name: never the response body or a message. */
export type InquiryMailSendResult =
  | { accepted: true; status: number }
  | { accepted: false; failure: 'not-accepted'; status: number; errorCodes: number[] }
  | { accepted: false; failure: 'timeout' | 'network'; errorName: string };

export type InquiryMailSender = (mail: InquiryMail, credentials: InquiryMailCredentials) => Promise<InquiryMailSendResult>;

export type InquiryMailFetch = (url: string, init: RequestInit) => Promise<Response>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function listHas(list: unknown, address: string): boolean {
  return Array.isArray(list) && list.includes(address);
}

/** HTTP 200, `success: true`, and the address delivered or queued, never bounced or suppressed. */
export function isInquiryMailAccepted(status: number, body: unknown, address: string): boolean {
  if (status !== 200 || !isRecord(body) || body.success !== true || !isRecord(body.result)) return false;
  const { result } = body;
  if (listHas(result.permanent_bounces, address) || listHas(result.suppressed_recipients, address)) return false;
  return listHas(result.delivered, address) || listHas(result.queued, address);
}

function errorCodesOf(body: unknown): number[] {
  if (!isRecord(body) || !Array.isArray(body.errors)) return [];
  return body.errors.flatMap((error: unknown) => (isRecord(error) && typeof error.code === 'number' ? [error.code] : []));
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch (_error) {
    return undefined;
  }
}

function sendUrlOf(accountId: string): string {
  return `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/email/sending/send`;
}

/** Only the exception's name, never its message. */
function errorNameOf(error: unknown): string {
  const name: unknown = typeof error === 'object' && error !== null ? (error as { name?: unknown }).name : undefined;
  return typeof name === 'string' ? name : 'unknown';
}

export function createInquiryMailSender(fetchMail: InquiryMailFetch, timeoutMs: number = INQUIRY_MAIL_TIMEOUT_MS): InquiryMailSender {
  return async (mail: InquiryMail, credentials: InquiryMailCredentials): Promise<InquiryMailSendResult> => {
    try {
      const response: Response = await fetchMail(sendUrlOf(credentials.accountId), {
        method: 'POST',
        headers: { Authorization: `Bearer ${credentials.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(mail),
        signal: AbortSignal.timeout(timeoutMs),
      });
      const body: unknown = await readJson(response);
      if (isInquiryMailAccepted(response.status, body, mail.to)) return { accepted: true, status: response.status };
      return { accepted: false, failure: 'not-accepted', status: response.status, errorCodes: errorCodesOf(body) };
    } catch (error) {
      const errorName: string = errorNameOf(error);
      const failure: 'timeout' | 'network' = errorName === 'TimeoutError' || errorName === 'AbortError' ? 'timeout' : 'network';
      return { accepted: false, failure, errorName };
    }
  };
}
