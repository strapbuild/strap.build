import type { Metadata } from 'next';

export type NotFoundContent = {
  heading: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
};

export const notFoundContent: NotFoundContent = {
  heading: '페이지를 찾을 수 없습니다',
  text: '주소가 바뀌었거나 없는 주소입니다.',
  buttonLabel: '첫 화면으로 가기',
  buttonHref: '/',
};

/** The page at any unknown address: a Korean title, kept out of search results. */
export const notFoundMetadata: Metadata = {
  title: '페이지를 찾을 수 없습니다 | 스트랩빌드',
  robots: { index: false },
};
