import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { workListDrawings } from '../src/components/home/work-list-drawings';
import { fieldsContent } from '../src/content/fields';

const items = fieldsContent.workList.items;
const ariaLabelOf = (markup: string): string | undefined => /role="img" aria-label="([^"]+)"/.exec(markup)?.[1];

describe('work list drawings', () => {
  it('gives every item a drawing, looked up by its key', () => {
    expect(new Set(items.map(({ id }) => id)).size).toBe(items.length);
    expect(Object.keys(workListDrawings).sort()).toEqual(items.map(({ id }) => id).sort());
  });

  it('pairs each item with its own drawing, never one drawing twice', () => {
    expect(items.map(({ id }) => workListDrawings[id].name)).toEqual([
      'ShippingBoardWindow',
      'ClinicTimetableWindow',
      'MembershipPhone',
      'KioskAndKitchenDrawing',
      'SellerMallWindow',
      'ExpertQuotesWindow',
      'SubscriptionBillingWindow',
      'EquipmentMonitorWindow',
      'ReceiptReadingDrawing',
      'DocumentAnswerWindow',
      'CollectionRunsWindow',
      'SlowServiceWindow',
    ]);
    expect(new Set(Object.values(workListDrawings)).size).toBe(items.length);
  });

  it('renders each drawing labelled for its own item, every label different', () => {
    const labels: (string | undefined)[] = items.map(({ id }) => ariaLabelOf(renderToStaticMarkup(createElement(workListDrawings[id]))));
    expect(labels).toEqual([
      '예시 화면: 주문부터 출고까지 이어지는 관리 화면',
      '예시 화면: 병원 예약과 접수 시간표',
      '예시 화면: 매장 멤버십과 예약 앱',
      '예시 화면: 무인 주문 키오스크와 주방 화면',
      '예시 화면: 여러 판매자가 입점한 쇼핑몰',
      '예시 화면: 요청에 전문가들이 보낸 견적',
      '예시 화면: 구독 결제와 정산 관리 화면',
      '예시 화면: 매장 설비 온도와 이상 알림',
      '예시 화면: 영수증에서 읽어 입력한 값',
      '예시 화면: 문서에서 근거를 찾아 답하는 챗봇',
      '예시 화면: 정해진 시간에 도는 자료 수집 기록',
      '예시 화면: 느린 원인 목록과 고치기 전후 비교',
    ]);
    expect(new Set(labels).size).toBe(items.length);
  });
});
