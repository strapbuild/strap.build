import type { Metadata } from 'next';

export const siteOrigin: string = 'https://strap.build';

export const shareImage: { readonly path: string; readonly width: number; readonly height: number } = {
  path: '/og-image.png',
  width: 1200,
  height: 630,
};

const pageTitle: string = '스트랩빌드 | 대표가 직접 만드는 소프트웨어 개발';
const searchDescription: string =
  '앱, 웹, 관리자 페이지, 서버, AI 기능을 대표가 직접 만들고 끝까지 책임집니다. 매주 진행 상황을 보여드리고, 납품 후 1년은 무상으로 고칩니다.';
const shareTitle: string = '대표가 직접 만들고, 끝까지 책임집니다.';
const shareDescription: string = '앱, 웹, 관리자 페이지, 서버, AI 기능을 한 곳에서 만드는 개발 회사 스트랩빌드입니다.';
const shareSiteName: string = '주식회사 스트랩빌드';

export const homeMetadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: pageTitle,
  description: searchDescription,
  openGraph: {
    type: 'website',
    url: siteOrigin,
    locale: 'ko_KR',
    siteName: shareSiteName,
    title: shareTitle,
    description: shareDescription,
    images: [{ url: shareImage.path, width: shareImage.width, height: shareImage.height, alt: shareTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: shareDescription,
    images: [{ url: shareImage.path, alt: shareTitle }],
  },
};
