/**
 * Contract between the inquiry form in the browser and the server function that receives it.
 * Pure: no browser, Node or Workers API.
 */
import {
  type InquiryContactErrorCode,
  type InquiryFieldErrors,
  type InquiryMessageErrorCode,
  type InquiryNameErrorCode,
} from './validate-inquiry';

export const INQUIRY_ENDPOINT_PATH = '/api/inquiry';

/** A send mark: lowercase UUID v4, as `crypto.randomUUID()` returns it. */
export const INQUIRY_MARK_PATTERN: RegExp = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

/** JSON body of `POST /api/inquiry`; every member is always present. */
export type InquiryRequestBody = {
  name: string;
  contact: string;
  message: string;
  /** One of the origin codes; `''` when none is chosen. */
  origin: string;
  mark: string;
  /** The hidden field; `''` from a person. */
  website: string;
};

export type InquiryAnswer =
  | { outcome: 'sent' }
  | { outcome: 'invalid'; fieldErrors: InquiryFieldErrors }
  | { outcome: 'refused-hidden-field' }
  | { outcome: 'too-many-sends' }
  | { outcome: 'in-progress' }
  | { outcome: 'failed' }
  | { outcome: 'malformed' };

export type InquiryAnswerOutcome = InquiryAnswer['outcome'];

type InquiryAnswerWithoutFieldErrors = Exclude<InquiryAnswer, { outcome: 'invalid' }>;

const OUTCOMES_WITHOUT_FIELD_ERRORS: readonly InquiryAnswerWithoutFieldErrors['outcome'][] = [
  'sent',
  'refused-hidden-field',
  'too-many-sends',
  'in-progress',
  'failed',
  'malformed',
];

const NAME_ERROR_CODES: readonly InquiryNameErrorCode[] = ['required', 'too-long'];
const CONTACT_ERROR_CODES: readonly InquiryContactErrorCode[] = ['required', 'too-long', 'wrong-shape'];
const MESSAGE_ERROR_CODES: readonly InquiryMessageErrorCode[] = ['required', 'too-short', 'too-long'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isOneOf<Code extends string>(codes: readonly Code[], value: unknown): value is Code {
  return typeof value === 'string' && (codes as readonly string[]).includes(value);
}

function parseFieldErrors(value: unknown): InquiryFieldErrors | undefined {
  if (!isRecord(value)) return undefined;
  const { name, contact, message } = value;
  if (name !== undefined && !isOneOf(NAME_ERROR_CODES, name)) return undefined;
  if (contact !== undefined && !isOneOf(CONTACT_ERROR_CODES, contact)) return undefined;
  if (message !== undefined && !isOneOf(MESSAGE_ERROR_CODES, message)) return undefined;
  if (name === undefined && contact === undefined && message === undefined) return undefined;
  return {
    ...(name === undefined ? {} : { name }),
    ...(contact === undefined ? {} : { contact }),
    ...(message === undefined ? {} : { message }),
  };
}

/**
 * Reads a parsed JSON answer. Returns nothing for anything outside the contract, including an
 * `invalid` answer without a known field code; extra members are dropped.
 */
export function parseInquiryAnswer(value: unknown): InquiryAnswer | undefined {
  if (!isRecord(value)) return undefined;
  const { outcome } = value;
  if (isOneOf(OUTCOMES_WITHOUT_FIELD_ERRORS, outcome)) return { outcome };
  if (outcome !== 'invalid') return undefined;
  const fieldErrors: InquiryFieldErrors | undefined = parseFieldErrors(value.fieldErrors);
  return fieldErrors === undefined ? undefined : { outcome, fieldErrors };
}
