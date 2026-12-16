import type { WorkListItemText } from '@/components/work-list';

export type FieldText = {
  title: string;
  body: string;
};

/** Stable key of a work list item; its drawing is looked up by this key, never by position. */
export type WorkListItemId =
  | 'shipping-board'
  | 'clinic-timetable'
  | 'membership'
  | 'kiosk-and-kitchen'
  | 'seller-mall'
  | 'expert-quotes'
  | 'subscription-billing'
  | 'equipment-monitor'
  | 'receipt-reading'
  | 'document-answer'
  | 'collection-runs'
  | 'slow-service';

export type WorkListItemContent = WorkListItemText & { id: WorkListItemId };

export type WorkListText = {
  /** Rendered as an h3; it carries the verb. */
  heading: string;
  items: readonly WorkListItemContent[];
};

export type FieldsContent = {
  heading: string;
  adminSystem: FieldText;
  webService: FieldText;
  mobileApp: FieldText;
  serverAndIntegration: FieldText;
  dashboardAndAutomation: FieldText;
  aiFeatures: FieldText;
  /** The last field, shown in the blue band. */
  modelFineTuning: FieldText;
  /** Shown after the blue band, before the closing line. */
  workList: WorkListText;
  closingLine: string;
};

export const fieldsContent: FieldsContent = {
  heading: '앱, 웹, 업무 시스템, AI까지 만듭니다',
  adminSystem: {
    title: '업무 시스템과 관리자 페이지',
    body: '엑셀과 메신저로 나눠 하던 주문, 고객, 재고 관리를 한 화면으로 모아 드립니다.',
  },
  webService: {
    title: '웹 서비스',
    body: '고객이 직접 가입하고, 예약하고, 결제하는 웹 서비스를 만들어 드립니다.',
  },
  mobileApp: {
    title: '모바일 앱',
    body: '고객님의 서비스를 아이폰과 안드로이드에서 쓰는 앱으로 만들어 드립니다.',
  },
  serverAndIntegration: {
    title: '서버와 연동',
    body: '앱과 웹 뒤에서 데이터를 처리하는 서버를 만들고, 이미 쓰고 계신 서비스와 연결해 드립니다.',
  },
  dashboardAndAutomation: {
    title: '데이터 대시보드와 자동화',
    body: '흩어진 숫자를 한눈에 보는 화면으로 모으고, 사람이 반복하던 작업은 저절로 돌아가게 해 드립니다.',
  },
  aiFeatures: {
    title: 'AI 기능',
    body: '고객 문의에 답하는 챗봇, 서류 속 글자를 읽어 입력해 주는 기능, 회사 문서에서 답을 찾아 주는 기능을 만들어 드립니다.',
  },
  modelFineTuning: {
    title: 'AI 모델 개발과 파인튜닝',
    body: '고객님의 데이터로 AI 모델을 새로 만들거나, 이미 있는 AI 모델을 고객님의 업무에 맞게 추가로 학습시켜 드립니다. 이 추가 학습을 파인튜닝이라고 합니다.',
  },
  workList: {
    heading: '예를 들면 이런 일을 맡습니다',
    items: [
      { id: 'shipping-board', title: '재고, 주문, 출고 관리', line: '주문을 받으면 재고가 맞춰지고 출고까지 이어지는 관리 시스템' },
      { id: 'clinic-timetable', title: '병원 예약과 환자 관리', line: '예약, 접수, 환자 정보를 한곳에서 보는 병원용 시스템' },
      { id: 'membership', title: '매장 멤버십과 예약 앱', line: '단골손님이 포인트와 쿠폰을 쓰고 예약도 하는 매장 전용 앱' },
      { id: 'kiosk-and-kitchen', title: '무인 주문 키오스크', line: '손님이 화면에서 주문하고 결제하면 주방 화면에 바로 뜨는 주문 시스템' },
      { id: 'seller-mall', title: '입점형 쇼핑몰', line: '여러 판매자가 들어와 상품을 팔고 각자 정산받는 쇼핑몰' },
      { id: 'expert-quotes', title: '전문가 매칭 플랫폼', line: '요청을 올리면 전문가가 견적을 보내고, 결제와 정산까지 이어지는 서비스' },
      { id: 'subscription-billing', title: '구독 결제와 정산 관리', line: '요금제, 정기 결제, 미납, 정산을 한곳에서 다루는 관리자 페이지' },
      {
        id: 'equipment-monitor',
        title: '매장 설비 원격 확인',
        line: '여러 매장의 냉장고 같은 설비 상태를 멀리서 보고, 이상이 생기면 알려 주는 시스템',
      },
      { id: 'receipt-reading', title: '영수증 자동 입력', line: '영수증을 찍으면 날짜, 금액, 상호를 읽어 입력해 주는 앱과 웹' },
      { id: 'document-answer', title: '문서에서 답을 찾는 챗봇', line: '회사 문서를 읽고, 근거가 된 부분과 함께 답을 보여 주는 챗봇' },
      { id: 'collection-runs', title: '데이터 수집 자동화', line: '정해진 시간에 자료를 모아 엑셀 보고서로 정리해 주는 프로그램' },
      {
        id: 'slow-service',
        title: '느려진 서비스 진단과 개선',
        line: '이미 쓰고 계신 서비스가 느리거나 자주 멈추는 원인을 찾아 고치는 작업',
      },
    ],
  },
  closingLine: '이 목록에 없는 소프트웨어도 만듭니다.',
};
