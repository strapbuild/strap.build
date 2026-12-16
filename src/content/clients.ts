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
    { nameKo: '아이코닉스' },
    { nameKo: '데이터타운' },
    { nameKo: '코어볼트' },
    { nameKo: '군인공제회' },
    { nameKo: '국방부' },
    { nameKo: 'KB국민은행' },
  ],
};
