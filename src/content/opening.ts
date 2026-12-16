export type OpeningContent = {
  companyName: string;
  descriptor: string;
  mainMessage: string;
  supports: readonly [string, string];
  buttonLabel: string;
  photoAlt: string;
};

export const openingContent: OpeningContent = {
  companyName: '스트랩빌드',
  descriptor: '소프트웨어 개발 회사',
  mainMessage: '대표가 직접 만들고, 끝까지 책임집니다.',
  supports: [
    '앱, 웹, 관리자 페이지, 서버를 한 곳에서 만듭니다. 업체를 나눠 찾고 조율하실 일이 없습니다.',
    '답변은 빠르고, 진행 상황은 매주 눈으로 확인하실 수 있습니다.',
  ],
  buttonLabel: '문의하기',
  photoAlt: '이호준 대표',
};
