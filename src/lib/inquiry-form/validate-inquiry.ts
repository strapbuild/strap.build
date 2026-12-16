/**
 * Field checks of the inquiry form, shared by the form in the browser and the server function.
 * Pure: no browser, Node or Workers API.
 */

export const INQUIRY_ORIGIN_CODES = ['', 'wishket', 'kmong', 'acquaintance', 'internet-search', 'elsewhere'] as const;

/** Where the visitor met us; `''` means no choice. */
export type InquiryOriginCode = (typeof INQUIRY_ORIGIN_CODES)[number];

/** Origins whose answer goes on the platform, so the contact may stay empty. */
export const INQUIRY_PLATFORM_ORIGIN_CODES: readonly InquiryOriginCode[] = ['wishket', 'kmong'];

export const INQUIRY_NAME_MAX_CHARACTERS = 50;
export const INQUIRY_CONTACT_MAX_CHARACTERS = 100;
export const INQUIRY_MESSAGE_MIN_CHARACTERS = 5;
export const INQUIRY_MESSAGE_MAX_CHARACTERS = 2000;
/** The message counter is shown only once the text passes this count. */
export const INQUIRY_MESSAGE_COUNTER_THRESHOLD = 1800;
export const INQUIRY_PHONE_MIN_DIGITS = 8;
export const INQUIRY_PHONE_MAX_DIGITS = 15;

export type InquiryFieldsInput = { name: string; contact: string; message: string; origin: InquiryOriginCode };

export type InquiryContactKind = 'email' | 'phone' | 'none';

export type NormalisedInquiry = {
  name: string;
  contact: string;
  contactKind: InquiryContactKind;
  message: string;
  origin: InquiryOriginCode;
};

export type InquiryNameErrorCode = 'required' | 'too-long';
export type InquiryContactErrorCode = 'required' | 'too-long' | 'wrong-shape';
export type InquiryMessageErrorCode = 'required' | 'too-short' | 'too-long';

/** At most one code per field; the origin never errs. */
export type InquiryFieldErrors = {
  name?: InquiryNameErrorCode;
  contact?: InquiryContactErrorCode;
  message?: InquiryMessageErrorCode;
};

export type ValidateInquiryResult = { ok: true; inquiry: NormalisedInquiry } | { ok: false; fieldErrors: InquiryFieldErrors };

const EMAIL_SHAPE: RegExp = /^[^\s@\p{Cc}]+@[^\s@\p{Cc}]+\.[^\s@\p{Cc}]+$/u;
const PHONE_SHAPE: RegExp = /^\+?[0-9 ()-]+$/;
const ASCII_DIGIT: RegExp = /[0-9]/g;

export function isInquiryOriginCode(value: string): value is InquiryOriginCode {
  return (INQUIRY_ORIGIN_CODES as readonly string[]).includes(value);
}

/** Unicode code points of the NFC form: a Hangul syllable counts 1 whether typed composed or decomposed. */
export function countInquiryCharacters(text: string): number {
  return Array.from(text.normalize('NFC')).length;
}

function normaliseSingleLine(value: string): string {
  return value.replace(/\r\n|\r|\n/g, ' ').trim();
}

function normaliseMultiLine(value: string): string {
  return value.replace(/\r\n?/g, '\n').trim();
}

/** True when the message, read the way a send reads it, is longer than the limit; the form shows this error while typing. */
export function isInquiryMessageOverLimit(message: string): boolean {
  return countInquiryCharacters(normaliseMultiLine(message)) > INQUIRY_MESSAGE_MAX_CHARACTERS;
}

function contactKindOf(contact: string): InquiryContactKind {
  if (contact === '') return 'none';
  return contact.includes('@') ? 'email' : 'phone';
}

function hasPhoneShape(contact: string): boolean {
  const digitCount: number = contact.match(ASCII_DIGIT)?.length ?? 0;
  return PHONE_SHAPE.test(contact) && digitCount >= INQUIRY_PHONE_MIN_DIGITS && digitCount <= INQUIRY_PHONE_MAX_DIGITS;
}

function hasContactShape(contact: string, kind: InquiryContactKind): boolean {
  if (kind === 'email') return EMAIL_SHAPE.test(contact);
  if (kind === 'phone') return hasPhoneShape(contact);
  return true;
}

function checkName(name: string): InquiryNameErrorCode | undefined {
  if (name === '') return 'required';
  if (countInquiryCharacters(name) > INQUIRY_NAME_MAX_CHARACTERS) return 'too-long';
  return undefined;
}

function checkContact(contact: string, kind: InquiryContactKind, origin: InquiryOriginCode): InquiryContactErrorCode | undefined {
  if (contact === '') return INQUIRY_PLATFORM_ORIGIN_CODES.includes(origin) ? undefined : 'required';
  if (countInquiryCharacters(contact) > INQUIRY_CONTACT_MAX_CHARACTERS) return 'too-long';
  if (!hasContactShape(contact, kind)) return 'wrong-shape';
  return undefined;
}

function checkMessage(message: string): InquiryMessageErrorCode | undefined {
  if (message === '') return 'required';
  const count: number = countInquiryCharacters(message);
  if (count > INQUIRY_MESSAGE_MAX_CHARACTERS) return 'too-long';
  if (count < INQUIRY_MESSAGE_MIN_CHARACTERS) return 'too-short';
  return undefined;
}

/** Normalises the four fields and checks them; running it again on its own output changes nothing. */
export function validateInquiry(input: InquiryFieldsInput): ValidateInquiryResult {
  const name: string = normaliseSingleLine(input.name);
  const contact: string = normaliseSingleLine(input.contact);
  const message: string = normaliseMultiLine(input.message);
  const contactKind: InquiryContactKind = contactKindOf(contact);

  const nameError: InquiryNameErrorCode | undefined = checkName(name);
  const contactError: InquiryContactErrorCode | undefined = checkContact(contact, contactKind, input.origin);
  const messageError: InquiryMessageErrorCode | undefined = checkMessage(message);

  if (nameError === undefined && contactError === undefined && messageError === undefined) {
    return { ok: true, inquiry: { name, contact, contactKind, message, origin: input.origin } };
  }
  return {
    ok: false,
    fieldErrors: {
      ...(nameError === undefined ? {} : { name: nameError }),
      ...(contactError === undefined ? {} : { contact: contactError }),
      ...(messageError === undefined ? {} : { message: messageError }),
    },
  };
}
