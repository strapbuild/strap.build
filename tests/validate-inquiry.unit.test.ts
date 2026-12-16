import { describe, expect, it } from 'vitest';
import { parseInquiryAnswer } from '../src/lib/inquiry-form/inquiry-endpoint-contract';
import {
  countInquiryCharacters,
  type InquiryFieldsInput,
  type InquiryOriginCode,
  isInquiryMessageOverLimit,
  isInquiryOriginCode,
  validateInquiry,
  type ValidateInquiryResult,
} from '../src/lib/inquiry-form/validate-inquiry';

const VALID_FIELDS: InquiryFieldsInput = {
  name: '김민수',
  contact: 'kim@example.com',
  message: '앱 만들고 싶어요',
  origin: '',
};

function validateWith(overrides: Partial<InquiryFieldsInput>): ValidateInquiryResult {
  return validateInquiry({ ...VALID_FIELDS, ...overrides });
}

const DECOMPOSED_GA = '가';
const EMOJI = '\u{1F600}';
const FAMILY_EMOJI = '\u{1F468}‍\u{1F469}‍\u{1F467}';

describe('validateInquiry', () => {
  it('marks name, contact and message required when every field is empty, and never the origin', () => {
    expect(validateInquiry({ name: '', contact: '', message: '', origin: '' })).toEqual({
      ok: false,
      fieldErrors: { name: 'required', contact: 'required', message: 'required' },
    });
  });

  it('treats a field of spaces only as empty', () => {
    expect(validateInquiry({ name: '   ', contact: ' \n ', message: '\r\n  ', origin: '' })).toEqual({
      ok: false,
      fieldErrors: { name: 'required', contact: 'required', message: 'required' },
    });
  });

  it.each([
    ['010-1234-5678', 'phone'],
    ['kim@example.com', 'email'],
  ] as const)('accepts contact %s as kind %s', (contact, kind) => {
    const result: ValidateInquiryResult = validateWith({ contact });
    expect(result).toEqual({ ok: true, inquiry: { ...VALID_FIELDS, contact, contactKind: kind } });
  });

  it.each(['+82 (10) 1234 5678', '01012345678', '+123456789012345'])('accepts phone shape %s', (contact) => {
    expect(validateWith({ contact }).ok).toBe(true);
  });

  it.each(['kim@example', '12345', 'kim @example.com', 'kim@@example.com', '+1234567890123456', '010-1234-567a', '010.1234.5678'])(
    'marks contact %s wrong-shape',
    (contact) => {
      expect(validateWith({ contact })).toEqual({ ok: false, fieldErrors: { contact: 'wrong-shape' } });
    },
  );

  it('marks a contact over 100 characters too-long before checking its shape', () => {
    expect(validateWith({ contact: 'a'.repeat(101) })).toEqual({ ok: false, fieldErrors: { contact: 'too-long' } });
  });

  it.each([
    [4, { ok: false, fieldErrors: { message: 'too-short' } }],
    [5, { ok: true }],
    [2000, { ok: true }],
    [2001, { ok: false, fieldErrors: { message: 'too-long' } }],
  ] as const)('judges a message of %i code points', (codePoints, expected) => {
    const message: string = EMOJI.repeat(codePoints);
    expect(validateWith({ message })).toMatchObject(expected);
  });

  it('accepts a name of 50 Hangul syllables and marks 51 too-long', () => {
    expect(validateWith({ name: '가'.repeat(50) }).ok).toBe(true);
    expect(validateWith({ name: '가'.repeat(51) })).toEqual({ ok: false, fieldErrors: { name: 'too-long' } });
  });

  it('counts a decomposed syllable as 1 against the limit and sends it unchanged', () => {
    const name: string = '가'.repeat(49) + DECOMPOSED_GA;
    expect(validateWith({ name })).toEqual({ ok: true, inquiry: { ...VALID_FIELDS, name, contactKind: 'email' } });
    expect(validateWith({ name: name + '가' })).toEqual({ ok: false, fieldErrors: { name: 'too-long' } });
  });

  it('counts an emoji name by code points, not UTF-16 units', () => {
    expect(validateWith({ name: EMOJI.repeat(50) }).ok).toBe(true);
    expect(validateWith({ name: EMOJI.repeat(51) })).toEqual({ ok: false, fieldErrors: { name: 'too-long' } });
  });

  it('turns a line break in name or contact into a space and trims every field', () => {
    const result: ValidateInquiryResult = validateWith({
      name: ' 김민수\r\n(가나다상사)\n',
      contact: '010-1234\r5678 ',
      message: '  앱 만들고 싶어요\n',
    });
    expect(result).toEqual({
      ok: true,
      inquiry: { name: '김민수 (가나다상사)', contact: '010-1234 5678', contactKind: 'phone', message: '앱 만들고 싶어요', origin: '' },
    });
  });

  it('keeps a message line break, counting \\r\\n as 1', () => {
    expect(validateWith({ message: 'ab\r\nc' })).toEqual({ ok: false, fieldErrors: { message: 'too-short' } });
    expect(validateWith({ message: 'ab\r\ncd\re' })).toMatchObject({ ok: true, inquiry: { message: 'ab\ncd\ne' } });
  });

  it('changes nothing when run again on its own output', () => {
    const first: ValidateInquiryResult = validateWith({ name: ' a\nb ', message: ' x\r\ny\r\nz ', contact: ' kim@example.com ' });
    if (!first.ok) throw new Error('expected the first run to pass');
    expect(validateInquiry(first.inquiry)).toEqual(first);
  });

  it.each(['wishket', 'kmong'] as const)('accepts an empty contact while origin is %s', (origin) => {
    expect(validateWith({ origin, contact: '' })).toEqual({
      ok: true,
      inquiry: { ...VALID_FIELDS, origin, contact: '', contactKind: 'none' },
    });
  });

  it.each(['', 'acquaintance', 'internet-search', 'elsewhere'] as const)(
    'marks an empty contact required while origin is "%s"',
    (origin) => {
      expect(validateWith({ origin, contact: '' })).toEqual({ ok: false, fieldErrors: { contact: 'required' } });
    },
  );

  it('still checks a contact given while a platform is chosen', () => {
    expect(validateWith({ origin: 'kmong', contact: '12345' })).toEqual({ ok: false, fieldErrors: { contact: 'wrong-shape' } });
  });
});

describe('countInquiryCharacters', () => {
  it('counts a composed and a decomposed Hangul syllable as 1', () => {
    expect(countInquiryCharacters('가')).toBe(1);
    expect(countInquiryCharacters(DECOMPOSED_GA)).toBe(1);
  });

  it('counts an emoji by code points, the same number the form and the server see', () => {
    expect(countInquiryCharacters(EMOJI)).toBe(1);
    expect(countInquiryCharacters(FAMILY_EMOJI)).toBe(Array.from(FAMILY_EMOJI).length);
  });

  it('counts spaces and line breaks', () => {
    expect(countInquiryCharacters('a b\nc')).toBe(5);
  });
});

describe('isInquiryMessageOverLimit', () => {
  it('is false at 2,000 characters and true at 2,001, counted the way a send counts them', () => {
    expect(isInquiryMessageOverLimit('가'.repeat(2000))).toBe(false);
    expect(isInquiryMessageOverLimit('가'.repeat(2001))).toBe(true);
    expect(isInquiryMessageOverLimit(` ${'가'.repeat(2000)}\n`)).toBe(false);
    expect(validateWith({ message: ` ${'가'.repeat(2000)}\n` }).ok).toBe(true);
  });
});

describe('isInquiryOriginCode', () => {
  it.each(['', 'wishket', 'kmong', 'acquaintance', 'internet-search', 'elsewhere'] satisfies InquiryOriginCode[])(
    'accepts "%s"',
    (code) => {
      expect(isInquiryOriginCode(code)).toBe(true);
    },
  );

  it.each(['Wishket', 'other', ' wishket'])('refuses "%s"', (code) => {
    expect(isInquiryOriginCode(code)).toBe(false);
  });
});

describe('parseInquiryAnswer', () => {
  it.each(['sent', 'refused-hidden-field', 'too-many-sends', 'in-progress', 'failed', 'malformed'])('reads outcome %s', (outcome) => {
    expect(parseInquiryAnswer({ outcome, extra: 1 })).toEqual({ outcome });
  });

  it('reads an invalid answer with its field codes', () => {
    const fieldErrors = { name: 'too-long', contact: 'wrong-shape', message: 'too-short' };
    expect(parseInquiryAnswer({ outcome: 'invalid', fieldErrors })).toEqual({ outcome: 'invalid', fieldErrors });
  });

  it.each([
    null,
    'sent',
    [],
    {},
    { outcome: 'unknown' },
    { outcome: 'invalid' },
    { outcome: 'invalid', fieldErrors: {} },
    { outcome: 'invalid', fieldErrors: { name: 'wrong-shape' } },
    { outcome: 'invalid', fieldErrors: { message: 'required', contact: 'bad' } },
  ])('returns nothing for %j', (value) => {
    expect(parseInquiryAnswer(value)).toBeUndefined();
  });
});
