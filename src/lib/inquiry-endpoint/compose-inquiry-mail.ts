/**
 * Builds the plain-text mail for one accepted inquiry. Pure: no clock, no I/O.
 */
import { inquiryFormContent, inquiryOriginOptions } from '../../content/inquiry-form';
import { inquiryMailContent } from '../../content/inquiry-mail';
import { type InquiryOriginCode, type NormalisedInquiry } from '../inquiry-form/validate-inquiry';

export const INQUIRY_MAIL_FROM = 'inquiry@strap.build';
export const INQUIRY_MAIL_TO = 'contact@strap.build';

/** JSON members of the mail-service send call; `reply_to` is absent unless replying by mail is wanted. */
export type InquiryMail = {
  from: string;
  to: string;
  subject: string;
  text: string;
  reply_to?: string;
};

const KOREAN_TIME_OFFSET_MS = 9 * 60 * 60 * 1000;

/** `YYYY. M. D. 오전|오후 h:mm` in Korean time (UTC+9, no daylight saving). */
export function formatKoreanReceiveTime(epochMs: number): string {
  const korean: Date = new Date(epochMs + KOREAN_TIME_OFFSET_MS);
  const hours: number = korean.getUTCHours();
  const period: string = hours < 12 ? inquiryMailContent.morning : inquiryMailContent.afternoon;
  const hour12: number = hours % 12 === 0 ? 12 : hours % 12;
  const minutes: string = String(korean.getUTCMinutes()).padStart(2, '0');
  return `${korean.getUTCFullYear()}. ${korean.getUTCMonth() + 1}. ${korean.getUTCDate()}. ${period} ${hour12}:${minutes}`;
}

function originLabelOf(origin: InquiryOriginCode): string {
  return inquiryOriginOptions.find((option) => option.code === origin)?.label ?? inquiryFormContent.sent.emptyOrigin;
}

const PRINTABLE_ASCII_ONLY = /^[\u0021-\u007E]+$/;

/** True when every character is printable ASCII (U+0021 to U+007E); the mail service refuses other characters in a reply address. */
export function isPrintableAsciiOnly(address: string): boolean {
  return PRINTABLE_ASCII_ONLY.test(address);
}

/** Platform origin wins over the contact kind, then a phone, then an email; none when no contact and no platform. */
function answerLineOf(inquiry: NormalisedInquiry): string | undefined {
  if (inquiry.origin === 'wishket' || inquiry.origin === 'kmong') return inquiryMailContent.answerLines.platform[inquiry.origin];
  if (inquiry.contactKind === 'phone') return inquiryMailContent.answerLines.phone;
  if (inquiry.contactKind === 'email') {
    return isPrintableAsciiOnly(inquiry.contact)
      ? inquiryMailContent.answerLines.email(inquiry.name)
      : inquiryMailContent.answerLines.emailNotReplyable;
  }
  return undefined;
}

function replyToOf(inquiry: NormalisedInquiry): string | undefined {
  const isPlatform: boolean = inquiry.origin === 'wishket' || inquiry.origin === 'kmong';
  return inquiry.contactKind === 'email' && !isPlatform && isPrintableAsciiOnly(inquiry.contact) ? inquiry.contact : undefined;
}

export function composeInquiryMail(inquiry: NormalisedInquiry, receivedAtEpochMs: number): InquiryMail {
  const { labels } = inquiryMailContent;
  const receivedAt: string = formatKoreanReceiveTime(receivedAtEpochMs);
  const originLabel: string = originLabelOf(inquiry.origin);
  const answerLine: string | undefined = answerLineOf(inquiry);
  const lines: string[] = [
    ...(answerLine === undefined ? [] : [answerLine]),
    `${labels.name}: ${inquiry.name}`,
    `${labels.contact}: ${inquiry.contact === '' ? inquiryFormContent.sent.emptyContact : inquiry.contact}`,
    `${labels.origin}: ${originLabel}`,
    `${labels.receivedAt}: ${receivedAt}`,
    '',
    `${labels.message}:`,
    inquiry.message,
  ];
  const replyTo: string | undefined = replyToOf(inquiry);
  return {
    from: INQUIRY_MAIL_FROM,
    to: INQUIRY_MAIL_TO,
    subject: inquiryMailContent.subject(originLabel, receivedAt),
    text: lines.join('\n'),
    ...(replyTo === undefined ? {} : { reply_to: replyTo }),
  };
}
