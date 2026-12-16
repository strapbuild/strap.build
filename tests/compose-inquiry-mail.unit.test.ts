import { describe, expect, it } from 'vitest';
import { composeInquiryMail, formatKoreanReceiveTime, type InquiryMail } from '../src/lib/inquiry-endpoint/compose-inquiry-mail';
import { isInquiryMailAccepted } from '../src/lib/inquiry-endpoint/send-inquiry-mail';
import { type NormalisedInquiry } from '../src/lib/inquiry-form/validate-inquiry';

/** 2026-12-16 15:07 in Korean time. */
const RECEIVED_AT_MS: number = Date.UTC(2026, 11, 16, 6, 7);
const RECEIVED_AT_TEXT = '2026. 12. 16. 오후 3:07';

const EMAIL_INQUIRY: NormalisedInquiry = {
  name: '김민수 (가나다상사)',
  contact: 'kim@example.com',
  contactKind: 'email',
  message: '지금은 엑셀로 주문을 관리합니다.\nTo: someone@example.com\nhttps://example.com',
  origin: 'acquaintance',
};

function composeWith(overrides: Partial<NormalisedInquiry>): InquiryMail {
  return composeInquiryMail({ ...EMAIL_INQUIRY, ...overrides }, RECEIVED_AT_MS);
}

function firstLineOf(mail: InquiryMail): string | undefined {
  return mail.text.split('\n')[0];
}

const EMAIL_ANSWER_LINE = '이 메일에 답장하면 김민수 (가나다상사) 님의 이메일로 갑니다.';
const NOT_REPLYABLE_ANSWER_LINE =
  '이메일 주소에 영문이 아닌 글자가 있어 답장으로는 보낼 수 없습니다. 아래 연락처의 주소로 새 메일을 보내세요. 이 메일에는 답장하지 마세요.';
const PHONE_ANSWER_LINE = '전화번호로 받았습니다. 문자나 전화로 연락해 주세요. 이 메일에는 답장하지 마세요.';
const WISHKET_ANSWER_LINE = '위시켓에서 온 문의입니다. 답은 위시켓 안에서만 보내세요. 이 메일에는 답장하지 마세요.';
const KMONG_ANSWER_LINE = '크몽에서 온 문의입니다. 답은 크몽 안에서만 보내세요. 이 메일에는 답장하지 마세요.';

describe('composeInquiryMail', () => {
  it('writes the whole mail for an email contact: company sender, plain text, message unchanged, reply to the visitor', () => {
    expect(composeInquiryMail(EMAIL_INQUIRY, RECEIVED_AT_MS)).toEqual({
      from: 'inquiry@strap.build',
      to: 'contact@strap.build',
      subject: `[문의 · 지인 소개] ${RECEIVED_AT_TEXT}`,
      text: [
        EMAIL_ANSWER_LINE,
        '이름: 김민수 (가나다상사)',
        '연락처: kim@example.com',
        '알게 된 곳: 지인 소개',
        `받은 때: ${RECEIVED_AT_TEXT}`,
        '',
        '문의 내용:',
        '지금은 엑셀로 주문을 관리합니다.',
        'To: someone@example.com',
        'https://example.com',
      ].join('\n'),
      reply_to: 'kim@example.com',
    });
  });

  it.each([
    ['', '선택 안 함'],
    ['acquaintance', '지인 소개'],
    ['internet-search', '인터넷 검색'],
    ['elsewhere', '그 밖의 곳'],
  ] as const)('keeps the email answer line and the reply address for origin %j, labelled %s', (origin, label) => {
    const mail: InquiryMail = composeWith({ origin });
    expect(mail.subject).toBe(`[문의 · ${label}] ${RECEIVED_AT_TEXT}`);
    expect(firstLineOf(mail)).toBe(EMAIL_ANSWER_LINE);
    expect(mail.text).toContain(`\n알게 된 곳: ${label}\n`);
    expect(mail.reply_to).toBe('kim@example.com');
  });

  it.each([
    ['', '선택 안 함'],
    ['acquaintance', '지인 소개'],
    ['internet-search', '인터넷 검색'],
    ['elsewhere', '그 밖의 곳'],
  ] as const)('tells to answer by phone, with no reply address, for a phone contact and origin %j', (origin, label) => {
    const mail: InquiryMail = composeWith({ origin, contact: '010-1234-5678', contactKind: 'phone' });
    expect(mail.subject).toBe(`[문의 · ${label}] ${RECEIVED_AT_TEXT}`);
    expect(firstLineOf(mail)).toBe(PHONE_ANSWER_LINE);
    expect(mail.text).toContain('\n연락처: 010-1234-5678\n');
    expect(mail).not.toHaveProperty('reply_to');
  });

  it.each([
    ['wishket', '위시켓', WISHKET_ANSWER_LINE],
    ['kmong', '크몽', KMONG_ANSWER_LINE],
  ] as const)('keeps the answer on %s whatever the contact, never with a reply address', (origin, label, answerLine) => {
    const contacts: readonly Pick<NormalisedInquiry, 'contact' | 'contactKind'>[] = [
      { contact: '', contactKind: 'none' },
      { contact: 'kim@example.com', contactKind: 'email' },
      { contact: '010-1234-5678', contactKind: 'phone' },
    ];
    contacts.forEach((contact) => {
      const mail: InquiryMail = composeWith({ origin, ...contact });
      expect(mail.subject).toBe(`[문의 · ${label}] ${RECEIVED_AT_TEXT}`);
      expect(firstLineOf(mail)).toBe(answerLine);
      expect(mail).not.toHaveProperty('reply_to');
    });
  });

  it.each([['문의시험@example.com'], ['kim@예시.com'], ['kim@example.한국']])(
    'sends without a reply address and tells to write a new mail for the non-ascii address %s',
    (contact) => {
      const mail: InquiryMail = composeWith({ contact });
      expect(firstLineOf(mail)).toBe(NOT_REPLYABLE_ANSWER_LINE);
      expect(mail.text).toContain(`\n연락처: ${contact}\n`);
      expect(mail.subject).toBe(`[문의 · 지인 소개] ${RECEIVED_AT_TEXT}`);
      expect(mail).not.toHaveProperty('reply_to');
    },
  );

  it('keeps the platform line and no reply address for a non-ascii address with a platform origin', () => {
    const mail: InquiryMail = composeWith({ origin: 'wishket', contact: '문의시험@example.com' });
    expect(firstLineOf(mail)).toBe(WISHKET_ANSWER_LINE);
    expect(mail.text).toContain('\n연락처: 문의시험@example.com\n');
    expect(mail).not.toHaveProperty('reply_to');
  });

  it('keeps the reply address and its answer line for an ascii address', () => {
    const mail: InquiryMail = composeWith({ contact: 'first.last+tag@example.co.kr' });
    expect(firstLineOf(mail)).toBe(EMAIL_ANSWER_LINE);
    expect(mail.reply_to).toBe('first.last+tag@example.co.kr');
  });

  it('writes 적지 않음 for an empty contact', () => {
    const mail: InquiryMail = composeWith({ origin: 'wishket', contact: '', contactKind: 'none' });
    expect(mail.text).toContain('\n연락처: 적지 않음\n');
  });

  it('puts no visitor value in the subject', () => {
    const mail: InquiryMail = composeWith({});
    expect(mail.subject).not.toContain('김민수');
    expect(mail.subject).not.toContain('kim@example.com');
    expect(mail.subject).not.toContain('엑셀');
  });

  it('carries only the five allowed members', () => {
    expect(Object.keys(composeWith({})).sort()).toEqual(['from', 'reply_to', 'subject', 'text', 'to']);
  });
});

describe('formatKoreanReceiveTime', () => {
  it.each([
    [Date.UTC(2026, 11, 15, 15, 5), '2026. 12. 16. 오전 12:05'],
    [Date.UTC(2026, 11, 16, 3, 5), '2026. 12. 16. 오후 12:05'],
    [Date.UTC(2026, 11, 16, 6, 7), '2026. 12. 16. 오후 3:07'],
    [Date.UTC(2026, 0, 1, 0, 0), '2026. 1. 1. 오전 9:00'],
    [Date.UTC(2026, 11, 31, 14, 59), '2026. 12. 31. 오후 11:59'],
  ])('writes %d as %s in Korean time', (epochMs, expected) => {
    expect(formatKoreanReceiveTime(epochMs)).toBe(expected);
  });

  it('fills subject and body with the same time', () => {
    const mail: InquiryMail = composeInquiryMail(EMAIL_INQUIRY, Date.UTC(2026, 11, 15, 15, 5));
    expect(mail.subject).toBe('[문의 · 지인 소개] 2026. 12. 16. 오전 12:05');
    expect(mail.text).toContain('\n받은 때: 2026. 12. 16. 오전 12:05\n');
  });
});

describe('isInquiryMailAccepted', () => {
  const to = 'contact@strap.build';
  const resultWith = (lists: Record<string, string[]>): unknown => ({
    success: true,
    errors: [],
    messages: [],
    result: { message_id: '<id@example.com>', delivered: [], permanent_bounces: [], queued: [], suppressed_recipients: [], ...lists },
  });

  it('accepts a delivered or queued address on HTTP 200 with success', () => {
    expect(isInquiryMailAccepted(200, resultWith({ delivered: [to] }), to)).toBe(true);
    expect(isInquiryMailAccepted(200, resultWith({ queued: [to] }), to)).toBe(true);
  });

  it('refuses another status, success false, a bounce, a suppression, or the address missing', () => {
    expect(isInquiryMailAccepted(202, resultWith({ delivered: [to] }), to)).toBe(false);
    expect(isInquiryMailAccepted(200, { success: false, errors: [{ code: 10001, message: 'x' }] }, to)).toBe(false);
    expect(isInquiryMailAccepted(200, resultWith({ permanent_bounces: [to] }), to)).toBe(false);
    expect(isInquiryMailAccepted(200, resultWith({ queued: [to], suppressed_recipients: [to] }), to)).toBe(false);
    expect(isInquiryMailAccepted(200, resultWith({ delivered: ['other@example.com'] }), to)).toBe(false);
    expect(isInquiryMailAccepted(200, undefined, to)).toBe(false);
  });
});
