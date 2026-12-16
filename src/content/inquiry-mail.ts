import { type InquiryPlatformOriginCode } from './inquiry-form';

/** Texts of the mail that carries an inquiry to the company mailbox. */
export const inquiryMailContent = {
  subject: (originLabel: string, receivedAt: string): string => `[문의 · ${originLabel}] ${receivedAt}`,
  answerLines: {
    email: (name: string): string => `이 메일에 답장하면 ${name} 님의 이메일로 갑니다.`,
    emailNotReplyable:
      '이메일 주소에 영문이 아닌 글자가 있어 답장으로는 보낼 수 없습니다. 아래 연락처의 주소로 새 메일을 보내세요. 이 메일에는 답장하지 마세요.',
    phone: '전화번호로 받았습니다. 문자나 전화로 연락해 주세요. 이 메일에는 답장하지 마세요.',
    platform: {
      wishket: '위시켓에서 온 문의입니다. 답은 위시켓 안에서만 보내세요. 이 메일에는 답장하지 마세요.',
      kmong: '크몽에서 온 문의입니다. 답은 크몽 안에서만 보내세요. 이 메일에는 답장하지 마세요.',
    } satisfies Record<InquiryPlatformOriginCode, string>,
  },
  labels: {
    name: '이름',
    contact: '연락처',
    origin: '알게 된 곳',
    receivedAt: '받은 때',
    message: '문의 내용',
  },
  morning: '오전',
  afternoon: '오후',
} as const;
