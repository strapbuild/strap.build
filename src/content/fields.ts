export type FieldText = {
  title: string;
  body: string;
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
  closingLine: '이 목록에 없는 소프트웨어도 만듭니다.',
};
