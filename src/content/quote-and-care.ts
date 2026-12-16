export type QuoteAndCareBlock = {
  title: string;
  body: string;
};

export type QuoteAndCareContent = {
  heading: string;
  quoteByFunction: QuoteAndCareBlock;
  extraCost: QuoteAndCareBlock;
  repairPeriod: QuoteAndCareBlock;
};

export const quoteAndCareContent: QuoteAndCareContent = {
  heading: '비용과 납품 후 보증을 미리 정하고 시작합니다',
  quoteByFunction: {
    title: '기능별 견적',
    body: '견적서는 기능별로 항목을 나눠서 드립니다. 무엇에 얼마가 드는지 항목마다 확인하실 수 있습니다.',
  },
  extraCost: {
    title: '추가 비용',
    body: '추가 비용은 두 경우에만 생깁니다. 합의한 기능 목록에 없는 기능을 더하실 때, 이미 확정한 기능을 바꾸실 때입니다. 금액은 먼저 알려드리고, 동의하신 뒤에 작업을 시작합니다.',
  },
  repairPeriod: {
    title: '납품 후 1년 무상 하자보수',
    body: '하자보수는 만든 기능에서 생긴 오류를 고치는 일입니다. 납품 후 1년 동안 무상으로 합니다.',
  },
};
