/** The ISO day the policy takes effect. Reset it on the release day; it is the only place the date is set. */
export const EFFECTIVE_DATE = '2026-12-16';

export const privacyPolicyPageTitle = '개인정보 처리방침 | 스트랩빌드';
export const privacyPolicyPageDescription =
  '주식회사 스트랩빌드가 strap.build 문의 양식으로 받는 개인정보를 어떻게 처리하는지 적은 방침입니다.';
export const privacyPolicyPageUrl = 'https://strap.build/privacy-policy';
export const privacyPolicyBackLabel = '돌아가기';
export const privacyPolicyHeading = '개인정보 처리방침';

/** Every blank of the policy except the effective date and the optional extra sender. All must be non-empty. */
export type BlankName = 'CLOUDFLARE_CONTACT' | 'GOOGLE_CONTACT' | 'GOOGLE_PURGE_DAYS' | 'CLOUDFLARE_MAIL_TASK' | 'COOKIE_LINE';

export type BlankValues = Readonly<Record<BlankName, string>>;

export const blankValues: BlankValues = {
  CLOUDFLARE_CONTACT: 'legal@cloudflare.com',
  GOOGLE_CONTACT: 'https://support.google.com/a/contact/googlecloud_dpr',
  GOOGLE_PURGE_DAYS: '180',
  CLOUDFLARE_MAIL_TASK: ', 문의 메일 발송',
  COOKIE_LINE: '이 사이트는 쿠키를 사용하지 않습니다.',
};

export type PolicyProcessorRowSource = { readonly label: string; readonly value: string };

export type PolicyProcessorSource = {
  readonly name: string;
  readonly rows: readonly PolicyProcessorRowSource[];
};

export type PolicyPartSource = {
  readonly heading: string;
  /** Paragraphs before the processors. */
  readonly lines: readonly string[];
  readonly processors?: readonly PolicyProcessorSource[];
  /** Paragraphs after the processors. */
  readonly closingLines?: readonly string[];
};

export type PolicySource = {
  readonly intro: string;
  readonly dateLine: string;
  readonly parts: readonly PolicyPartSource[];
};

/** Extra mail senders that process inquiries. Empty while Cloudflare sends the mail; a value is a full processor entry. */
export const otherMailSenderProcessors: readonly PolicyProcessorSource[] = [];

const effectiveDateBlank = '{{EFFECTIVE_DATE}}';

export const privacyPolicySource: PolicySource = {
  intro: "주식회사 스트랩빌드(이하 '회사')는 strap.build의 문의 양식으로 받는 개인정보를 아래와 같이 처리합니다.",
  dateLine: `시행일: ${effectiveDateBlank}`,
  parts: [
    {
      heading: '1. 처리 목적',
      lines: ['개발 의뢰와 상담 문의를 확인하고 답변하기 위해 처리합니다.', '답변 외의 목적에는 쓰지 않습니다.'],
    },
    {
      heading: '2. 처리하는 항목',
      lines: [
        '필수 항목: 이름, 연락처(이메일 또는 전화번호), 문의 내용',
        '선택 항목: 알게 된 곳',
        '알게 된 곳으로 위시켓이나 크몽을 고르면 연락처도 선택 항목입니다.',
        '문의 내용에 직접 적으신 정보도 함께 처리합니다. 주민등록번호나 비밀번호는 적지 말아 주세요.',
        '문의를 보낼 때 스팸을 막기 위해 보낸 기기의 IP 주소가 Cloudflare에서 짧은 시간 확인됩니다. 회사는 이를 저장하지 않습니다.',
      ],
    },
    {
      heading: '3. 처리의 법적 근거',
      lines: [
        '개인정보 보호법 제15조제1항제4호에 따라, 문의하신 분의 요청으로 계약을 맺는 과정에서 필요한 조치를 하기 위해 동의 없이 처리합니다.',
        '동의 없이 처리하는 항목은 이름, 연락처, 문의 내용, 알게 된 곳이며, 근거는 위와 같습니다.',
      ],
    },
    {
      heading: '4. 보유 기간과 파기',
      lines: [
        '문의에 마지막으로 답변한 날부터 1년 동안 보관합니다. 답변하지 못한 문의는 받은 날부터 1년 동안 보관합니다.',
        '보유 기간이 지나면 지체 없이 파기합니다.',
        '파기는 개인정보 보호책임자가 합니다. 문의 메일을 받는 메일함에서 삭제하고 휴지통도 비워 복구할 수 없게 합니다. 삭제한 메일은 Google의 시스템에서 최대 {{GOOGLE_PURGE_DAYS}}일 안에 모두 지워집니다.',
        '문의가 계약으로 이어지면 계약 관련 중요 서류는 상법 제33조에 따라 10년(전표 등은 5년) 동안 따로 보관합니다.',
        '이 양식은 받은 문의를 메일함 외에는 저장하지 않습니다.',
      ],
    },
    {
      heading: '5. 제3자 제공',
      lines: ['받은 개인정보를 제3자에게 제공하지 않습니다.'],
    },
    {
      heading: '6. 처리 위탁과 국외 이전',
      lines: [
        '회사는 아래 업체에 개인정보 처리를 맡기며, 이 업체들은 국외에서 개인정보를 처리합니다.',
        '국외 이전의 근거: 개인정보 보호법 제28조의8제1항제3호가목(계약을 맺고 이행하는 데 필요한 처리 위탁과 보관으로서, 법에서 정한 사항을 이 방침에 공개한 경우)',
      ],
      processors: [
        {
          name: 'Cloudflare, Inc.',
          rows: [
            { label: '맡기는 업무', value: '사이트 제공, 문의 양식 전달{{CLOUDFLARE_MAIL_TASK}}' },
            { label: '이전 국가', value: '미국 및 Cloudflare의 시설이 있는 국가' },
            { label: '이전 시기와 방법', value: '문의를 보낼 때마다 암호화된 인터넷 연결(HTTPS)로 전송' },
            { label: '이전 항목', value: '이름, 연락처, 문의 내용, 알게 된 곳' },
            { label: '이용 목적과 보유 기간', value: '위 업무를 하는 동안만 처리하며 문의 내용을 저장하지 않습니다.' },
            { label: '연락처', value: '{{CLOUDFLARE_CONTACT}}' },
          ],
        },
        {
          name: 'Google LLC (Google Workspace)',
          rows: [
            { label: '맡기는 업무', value: '문의 메일의 수신과 보관' },
            { label: '이전 국가', value: '미국 및 Google의 시설이 있는 국가' },
            { label: '이전 시기와 방법', value: '문의 메일이 도착할 때 인터넷으로 전송되어 보관' },
            { label: '이전 항목', value: '이름, 연락처, 문의 내용, 알게 된 곳' },
            { label: '이용 목적과 보유 기간', value: '문의 메일 보관, 위 4항의 보유 기간까지' },
            { label: '연락처', value: '{{GOOGLE_CONTACT}}' },
          ],
        },
        ...otherMailSenderProcessors,
      ],
      closingLines: [
        '각 업체와 개인정보 보호 조건을 정한 계약을 맺고 있습니다.',
        '국외 이전을 원하지 않으시면 문의를 보내지 않으실 수 있습니다. 이 경우 문의 접수와 답변은 이루어지지 않습니다.',
      ],
    },
    {
      heading: '7. 이용자의 권리와 행사 방법',
      lines: [
        '언제든지 본인의 개인정보를 열람하고, 정정이나 삭제, 처리 정지를 요청할 수 있습니다. 법정대리인도 같은 요청을 할 수 있습니다.',
        '요청은 contact@strap.build 로 보내 주세요. 문의에 적으신 연락처와 같은지 확인한 뒤 지체 없이 처리합니다.',
      ],
    },
    {
      heading: '8. 안전성 확보 조치',
      lines: [
        '사이트와 문의 양식은 암호화된 연결(HTTPS)로만 이용할 수 있습니다.',
        '문의를 받는 메일함은 접근할 수 있는 사람을 개인정보 보호책임자로 제한합니다.',
        '문의 내용을 기록(로그)에 남기지 않습니다.',
      ],
    },
    {
      heading: '9. 자동으로 만들어지는 정보',
      lines: [
        '{{COOKIE_LINE}}',
        '사이트에 접속하면 접속 기록(IP 주소 등)이 Cloudflare에서 사이트 운영을 위해 자동으로 만들어질 수 있습니다. 회사는 이를 문의 응대에 쓰지 않습니다. 이 기록은 사이트 이용에 따르는 것이라 따로 거부할 수 없습니다.',
        '작성 중인 문의 내용은 보내기 전까지 방문자 기기에만 임시로 있습니다. 보내기를 마치거나 탭을 닫으면 지워집니다.',
      ],
    },
    {
      heading: '10. 개인정보 보호책임자',
      lines: [
        '성명: 이호준 (대표)',
        '이메일: contact@strap.build',
        '개인정보 처리와 관련한 문의, 불만, 피해 구제 요청은 이 연락처로 보내 주세요.',
      ],
    },
    {
      heading: '11. 방침의 변경',
      lines: [
        `이 방침은 ${effectiveDateBlank}부터 적용합니다. 내용이 바뀌면 이 페이지에 바뀐 날짜와 내용을 적습니다.`,
        `변경 이력: ${effectiveDateBlank} 처음 시행`,
      ],
    },
  ],
};

/** A piece of a line: plain text, or the effective date shown as a `time`. */
export type PolicyLineSegment =
  { readonly kind: 'text'; readonly text: string } | { readonly kind: 'date'; readonly iso: string; readonly label: string };

export type PolicyLine = readonly PolicyLineSegment[];

export type PolicyProcessor = {
  readonly name: string;
  readonly rows: readonly PolicyProcessorRowSource[];
};

export type PolicyPart = {
  readonly heading: string;
  readonly lines: readonly PolicyLine[];
  readonly processors: readonly PolicyProcessor[];
  readonly closingLines: readonly PolicyLine[];
};

export type ResolvedPolicy = {
  readonly intro: PolicyLine;
  readonly dateLine: PolicyLine;
  readonly parts: readonly PolicyPart[];
};

const isoDatePattern = /^(\d{4})-(\d{2})-(\d{2})$/;

/** `2026-12-16` becomes `2026년 12월 16일`; throws on anything that is not a real ISO day. */
export function formatEffectiveDate(iso: string): string {
  const match = isoDatePattern.exec(iso);
  if (match === null) {
    throw new Error(`Effective date must be an ISO day (YYYY-MM-DD), got "${iso}"`);
  }
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (probe.getUTCFullYear() !== year || probe.getUTCMonth() !== month - 1 || probe.getUTCDate() !== day) {
    throw new Error(`Effective date is not a real day: "${iso}"`);
  }
  return `${year}년 ${month}월 ${day}일`;
}

function assertNoBlankLeft(text: string): void {
  if (text.includes('{{')) {
    throw new Error(`Privacy policy text still holds an unresolved blank: "${text}"`);
  }
}

function assertBlankValuesFilled(values: BlankValues): void {
  for (const [name, value] of Object.entries(values)) {
    if (value.trim() === '') {
      throw new Error(`Privacy policy blank ${name} is empty`);
    }
  }
}

function substituteBlanks(text: string, values: BlankValues): string {
  return Object.entries(values).reduce((resolved, [name, value]) => resolved.split(`{{${name}}}`).join(value), text);
}

function resolveText(text: string, values: BlankValues): string {
  const resolved = substituteBlanks(text, values);
  assertNoBlankLeft(resolved);
  return resolved;
}

function resolveLine(text: string, values: BlankValues, effectiveDate: string): PolicyLine {
  const label = formatEffectiveDate(effectiveDate);
  return substituteBlanks(text, values)
    .split(effectiveDateBlank)
    .flatMap((piece, index): PolicyLineSegment[] => {
      assertNoBlankLeft(piece);
      const date: PolicyLineSegment[] = index === 0 ? [] : [{ kind: 'date', iso: effectiveDate, label }];
      return piece === '' ? date : [...date, { kind: 'text', text: piece }];
    });
}

/** Fills every blank of the policy; throws when a blank value is empty or any `{{` remains, which stops the build. */
export function resolvePrivacyPolicy(source: PolicySource, values: BlankValues, effectiveDate: string): ResolvedPolicy {
  assertBlankValuesFilled(values);
  const line = (text: string): PolicyLine => resolveLine(text, values, effectiveDate);
  return {
    intro: line(source.intro),
    dateLine: line(source.dateLine),
    parts: source.parts.map((part) => ({
      heading: resolveText(part.heading, values),
      lines: part.lines.map(line),
      processors: (part.processors ?? []).map((processor) => ({
        name: resolveText(processor.name, values),
        rows: processor.rows.map((row) => ({ label: resolveText(row.label, values), value: resolveText(row.value, values) })),
      })),
      closingLines: (part.closingLines ?? []).map(line),
    })),
  };
}

export const privacyPolicyText: ResolvedPolicy = resolvePrivacyPolicy(privacyPolicySource, blankValues, EFFECTIVE_DATE);
