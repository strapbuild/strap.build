import {
  type InquiryContactErrorCode,
  type InquiryMessageErrorCode,
  type InquiryNameErrorCode,
  type InquiryOriginCode,
} from '../lib/inquiry-form/validate-inquiry';

export type ChosenInquiryOriginCode = Exclude<InquiryOriginCode, ''>;
export type InquiryOriginOption = { readonly code: ChosenInquiryOriginCode; readonly label: string };
export type InquiryPlatformOriginCode = Extract<InquiryOriginCode, 'wishket' | 'kmong'>;

/** Writes a count with comma grouping, as the limits are written (`2,000`). */
function formatInquiryCount(count: number): string {
  return String(count).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** Options of 저희를 알게 된 곳, in display order, after the empty first option. */
export const inquiryOriginOptions: readonly InquiryOriginOption[] = [
  { code: 'wishket', label: '위시켓' },
  { code: 'kmong', label: '크몽' },
  { code: 'acquaintance', label: '지인 소개' },
  { code: 'internet-search', label: '인터넷 검색' },
  { code: 'elsewhere', label: '그 밖의 곳' },
];

/** Notice shown under the origin choice while a platform is chosen. */
export const inquiryPlatformNotices: Readonly<Record<InquiryPlatformOriginCode, string>> = {
  wishket:
    '위시켓에서 만나셨다면 답은 위시켓 안에서 드립니다. 연락처는 비워 두셔도 됩니다. 위시켓에 올리신 프로젝트 이름을 문의 내용에 적어 주세요.',
  kmong:
    '크몽에서 만나셨다면 답은 크몽 안에서 드립니다. 연락처는 비워 두셔도 됩니다. 크몽에서 쓰시는 이름과 보신 서비스를 문의 내용에 적어 주세요.',
};

export type InquiryFieldErrorMessages = {
  readonly name: Readonly<Record<InquiryNameErrorCode, string>>;
  readonly contact: Readonly<Record<InquiryContactErrorCode, string>>;
  readonly message: Readonly<Record<Exclude<InquiryMessageErrorCode, 'too-long'>, string>> & {
    readonly 'too-long': (count: number) => string;
  };
};

/** Message under a field for each error code; the message over-limit text takes the current count. */
export const inquiryFieldErrorMessages: InquiryFieldErrorMessages = {
  name: {
    required: '이름을 적어 주세요.',
    'too-long': '이름은 50자 안으로 적어 주세요.',
  },
  contact: {
    required: '답을 드릴 연락처를 적어 주세요.',
    'wrong-shape': '이메일이나 전화번호로 적어 주세요. 예: name@example.com, 010-1234-5678',
    'too-long': '연락처는 100자 안으로 적어 주세요.',
  },
  message: {
    required: '문의 내용을 적어 주세요.',
    'too-short': '조금만 더 적어 주세요. 5자 이상이면 됩니다.',
    'too-long': (count: number): string => `문의 내용은 2,000자까지 적을 수 있습니다. 지금 ${formatInquiryCount(count)}자입니다.`,
  },
};

/** Counter under the message box, shown once the text passes the counter threshold. */
export function inquiryMessageCounter(count: number): string {
  return `${formatInquiryCount(count)}/2,000`;
}

export const inquiryFormContent = {
  heading: '문의하기',
  introLines: ['이름, 연락처, 하고 싶은 일만 적어 주세요.', '개발 의뢰와 상담 문의를 받습니다.'],
  fields: {
    name: {
      label: '이름',
      placeholder: '예: 김민수 (가나다상사)',
      help: '회사 이름이 있으면 함께 적어 주세요.',
    },
    contact: {
      label: '연락처',
      optionalLabel: '연락처 (선택)',
      placeholder: '이메일 또는 전화번호',
      help: '이 연락처로 답을 드립니다. 전화번호를 적으시면 문자나 전화로 연락드립니다.',
    },
    message: {
      label: '문의 내용',
      placeholder: '예: 지금은 엑셀로 주문을 관리합니다. 직원들이 같이 볼 수 있는 앱이 있으면 좋겠습니다.',
      helpLines: [
        '만들고 싶은 것, 지금 불편한 일, 궁금한 점을 편하게 적어 주세요. 기능 이름이나 기술 용어는 모르셔도 됩니다.',
        '아직 정하지 못하셨다면 상담만 받고 싶다고 적으셔도 됩니다.',
        '주민등록번호나 비밀번호는 적지 말아 주세요.',
      ],
    },
    origin: {
      label: '저희를 알게 된 곳 (선택)',
      emptyOption: '선택해 주세요',
    },
    website: {
      label: '웹사이트',
    },
  },
  buttons: {
    send: '보내기',
    sending: '보내는 중',
    retry: '다시 보내기',
  },
  slowLine: '시간이 조금 걸리고 있습니다. 이 화면을 그대로 두고 기다려 주세요.',
  failed:
    "문의를 보내지 못했습니다. 적으신 내용은 그대로 있습니다. 잠시 뒤 '다시 보내기'를 눌러 주세요. 계속 안 되면 contact@strap.build 로 보내 주세요.",
  refused: '짧은 시간에 여러 번 보내셨습니다. 잠시 뒤 다시 보내 주세요. 급하시면 contact@strap.build 로 보내 주세요.',
  noScript: '지금 이 화면에서는 문의 양식을 쓸 수 없습니다. contact@strap.build 로 문의를 보내 주세요.',
  sent: {
    heading: '문의를 받았습니다',
    replyLine: '남겨 주신 연락처로 빠르게 답해 드리겠습니다.',
    platformReplyLines: {
      wishket: '위시켓 안에서 빠르게 답해 드리겠습니다.',
      kmong: '크몽 안에서 빠르게 답해 드리겠습니다.',
    } satisfies Record<InquiryPlatformOriginCode, string>,
    recapHeading: '보내 주신 내용',
    recapLabels: {
      name: '이름',
      contact: '연락처',
      origin: '알게 된 곳',
      message: '문의 내용',
    },
    emptyContact: '적지 않음',
    emptyOrigin: '선택 안 함',
    closingLine: '이 화면을 닫으면 다시 볼 수 없습니다.',
  },
  privacyNotice: {
    text: '받는 정보는 이름, 연락처, 문의 내용, 알게 된 곳입니다. 답변을 드리는 데만 쓰고, 마지막으로 답해 드린 날부터(답하지 못하면 받은 날부터) 1년 동안 보관한 뒤 지웁니다.',
    linkText: '개인정보 처리방침 보기',
  },
} as const;
