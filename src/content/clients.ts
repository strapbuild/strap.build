import type { ClientLogo } from '@/components/client-logo-grid';

export type ClientEntry = {
  nameKo: string;
  /** Logo file of the client; without one the cell shows the name as text. */
  logo?: ClientLogo;
};

export type ClientsContent = {
  heading: string;
  entries: readonly ClientEntry[];
};

export const clientsContent: ClientsContent = {
  heading: '고객사',
  entries: [
    {
      nameKo: '아이코닉스',
      logo: { src: '/client-logo/iconix.png', width: 461, height: 100, maxHeightStep: 8 },
    },
    { nameKo: '데이터타운' },
    { nameKo: '코어볼트' },
    {
      nameKo: '군인공제회',
      logo: { src: '/client-logo/mmaa.svg', width: 336, height: 60, maxHeightStep: 9 },
    },
    {
      nameKo: '국방부',
      logo: { src: '/client-logo/rok-mnd.png', width: 1527, height: 392, maxHeightStep: 11 },
    },
    {
      nameKo: 'KB국민은행',
      logo: { src: '/client-logo/kb-bank.svg', width: 370, height: 61, maxHeightStep: 9 },
    },
  ],
};
