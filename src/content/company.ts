/** One constant each for the values other parts of the page also read. */
export const companyAddress = '(04034) 서울 마포구 양화로 81, 415호 (서교동, H 스퀘어)';
export const companyRegistrationNumber = '736-87-03067';
export const companyEmail = 'contact@strap.build';

export type CompanyFact = {
  term: string;
  value: string;
};

export type CompanyFooterContent = {
  logoLabel: string;
  companyName: string;
  facts: readonly CompanyFact[];
  privacyLinkLabel: string;
  privacyLinkHref: string;
};

export const companyFooterContent: CompanyFooterContent = {
  logoLabel: '스트랩빌드',
  companyName: '주식회사 스트랩빌드',
  facts: [
    { term: '대표', value: '이호준' },
    { term: '사업자등록번호', value: companyRegistrationNumber },
    { term: '본사', value: companyAddress },
    { term: '이메일', value: companyEmail },
  ],
  privacyLinkLabel: '개인정보 처리방침',
  privacyLinkHref: '/privacy-policy',
};

export type EnglishFooterContent = {
  heading: string;
  introduction: string;
  details: readonly string[];
};

export const englishFooterContent: EnglishFooterContent = {
  heading: 'English',
  introduction:
    'Strapbuild Inc. is a Seoul-based company that builds software for businesses: mobile apps, web services, admin systems, servers and AI features. The founder builds every project personally, from the first meeting to delivery, and stays accountable for the result.',
  details: [
    'Strapbuild Inc.',
    'CEO HoJun Lee',
    `Business Registration No. ${companyRegistrationNumber}`,
    'Address: Room 415, 81 Yanghwa-ro, Mapo-gu, Seoul, 04034, Republic of Korea',
    `Email: ${companyEmail}`,
  ],
};
