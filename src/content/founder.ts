import type { CareerRow } from '@/components/career-table';

/** Years of development experience named in the role line. Changed by hand when 2027-06 begins. */
const founderYearCount = 13;

export type FounderContent = {
  heading: string;
  name: string;
  roleWord: string;
  roleLine: string;
  careerRows: readonly CareerRow[];
  workingLine: string;
  aiLine: string;
};

export const founderContent: FounderContent = {
  heading: '만드는 사람은 이호준 대표입니다',
  name: '이호준',
  roleWord: '대표',
  roleLine: `2014년부터 개발해 온 ${founderYearCount}년차 개발자`,
  careerRows: [
    { years: '현재', role: '스트랩빌드 대표, 앱과 서버를 직접 개발' },
    { years: '2020~2023', role: '숨고, 모바일 개발팀 리드' },
    { years: '2018~2020', role: '이큐브랩' },
    { years: '2014~2018', role: '아레나, 그루기술, 진화컴즈, 리치웨어시스템즈' },
  ],
  workingLine: '첫 상담부터 개발, 납품까지 대표가 맡습니다. 하청이나 다른 업체에 넘기지 않습니다.',
  aiLine: 'AI 기능은 AI 리서처·엔지니어와 함께 설계합니다.',
};
