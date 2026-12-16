/** Which drawing stands beside a promise. */
export type WayOfWorkingPromiseId = 'function-list' | 'questions' | 'weekly-demo' | 'source-code';

export type WayOfWorkingPromise = {
  id: WayOfWorkingPromiseId;
  title: string;
  text: string;
};

export type WayOfWorkingContent = {
  heading: string;
  /** In display order: function list, replies, demo, source code. */
  promises: readonly WayOfWorkingPromise[];
};

export const wayOfWorkingContent: WayOfWorkingContent = {
  heading: '무엇을 만드는지, 어디까지 왔는지 늘 보입니다',
  promises: [
    {
      id: 'function-list',
      title: '만들 기능을 글로 먼저 확인',
      text: '개발을 시작하기 전에 만들 기능을 쉬운 말로 적은 목록을 드리고, 함께 확인합니다. 서로 다르게 이해한 부분을 만들기 전에 찾습니다.',
    },
    {
      id: 'questions',
      title: '빠른 답변',
      text: '질문과 요청에는 빠르게 답합니다. 개발하는 사람이 직접 답하니 말이 중간에서 달라지지 않습니다.',
    },
    {
      id: 'weekly-demo',
      title: '매주 데모',
      text: '매주 실제로 돌아가는 화면(데모)을 보여드립니다. 방향이 다르면 그 주에 바로잡을 수 있습니다.',
    },
    {
      id: 'source-code',
      title: '계약을 마치면 소스 코드까지 전달',
      text: '소스 코드는 프로그램의 원본입니다. 계약을 모두 마치면 이 원본을 고객님께 드립니다. 나중에 다른 개발사에 맡기셔도 이어갈 수 있습니다.',
    },
  ],
};
