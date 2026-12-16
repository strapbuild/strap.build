import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fieldsContent } from '../src/content/fields';

const fieldsSectionSource: string = readFileSync(join(__dirname, '..', 'src', 'components', 'home', 'fields-section.tsx'), 'utf8');

const workListTexts: string[] = [
  fieldsContent.workList.heading,
  ...fieldsContent.workList.items.flatMap(({ title, line }) => [title, line]),
];

describe('fields content', () => {
  it('has the work list heading and twelve keyed items in order, word for word', () => {
    expect(fieldsContent.workList.heading).toBe('예를 들면 이런 일을 맡습니다');
    expect(fieldsContent.workList.items).toEqual([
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
    ]);
  });

  it('puts the work list after the last field and the closing line after the work list', () => {
    const keys: string[] = Object.keys(fieldsContent);
    expect(keys.slice(-3)).toEqual(['modelFineTuning', 'workList', 'closingLine']);
    expect(fieldsContent.closingLine).toBe('이 목록에 없는 소프트웨어도 만듭니다.');
    const bandAt: number = fieldsSectionSource.indexOf('<BlueBand ');
    const workListBlockAt: number = fieldsSectionSource.indexOf('<WorkListBlock ');
    const workListAt: number = fieldsSectionSource.indexOf('<WorkList ');
    const closingLineAt: number = fieldsSectionSource.indexOf('{closingLine}');
    expect(bandAt).toBeGreaterThan(-1);
    expect(workListBlockAt).toBeGreaterThan(bandAt);
    expect(closingLineAt).toBeGreaterThan(workListAt);
  });

  it('keeps the work list free of design words, claims and cases', () => {
    for (const forbidden of ['디자인', 'UI', 'UX', '경험', '실적', '사례', '프로젝트']) {
      workListTexts.forEach((text: string) => expect(text).not.toContain(forbidden));
    }
  });

  it('never says that a thing was built or delivered', () => {
    const pastDelivery: RegExp[] = [
      /[았었였했됐왔줬켰]/,
      /만든/,
      /만들어\s?온/,
      /해\s?온/,
      /납품/,
      /구축한/,
      /개발한/,
      /완료/,
      /운영\s?중/,
      /도입한/,
      /제작한/,
    ];
    workListTexts.forEach((text: string) => pastDelivery.forEach((pattern: RegExp) => expect(text).not.toMatch(pattern)));
  });

  it('puts no number on a work list item', () => {
    fieldsContent.workList.items.forEach(({ title, line }) => expect(`${title} ${line}`).not.toMatch(/[0-9]/));
  });
});
