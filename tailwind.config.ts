import type { Config } from 'tailwindcss';

const rem = (px: number): string => `${px / 16}rem`;

type TypeStyle = [size: string, style: { lineHeight: string; letterSpacing: string; fontWeight: string }];

const type = (px: number, lineHeight: string, letterSpacing: string, fontWeight: string): TypeStyle => [
  rem(px),
  { lineHeight, letterSpacing, fontWeight },
];

export const colors = {
  ground: '#FFFFFF',
  'ground-pale': '#F4F6FA',
  'ground-photo': '#E4E7EA',
  brand: '#0D4ABC',
  'brand-dark': '#093A96',
  'brand-300': '#9DB9EE',
  'brand-200': '#C6D7F6',
  'brand-100': '#DFE8FA',
  'brand-50': '#EFF4FD',
  'on-brand': '#FFFFFF',
  'on-brand-soft': '#E6EDFB',
  ink: '#0B1324',
  'ink-soft': '#28324A',
  muted: '#545E73',
  rule: '#E3E8F0',
  'rule-soft': '#EDF1F6',
  'rule-strong': '#D7DEE8',
  field: '#C5CEDB',
  'field-placeholder': '#6A7386',
  error: '#B42318',
  'status-ok': '#127A57',
  'status-ok-pale': '#E3F4EC',
  panel: '#111A2B',
  'panel-text': '#D3DBE8',
  'panel-muted': '#9AA6BB',
  'drawn-fill': '#EAEFF6',
  'drawn-tint': '#F7F9FB',
  'drawn-off': '#B9C3D2',
  'drawn-struck': '#A6AEBB',
} as const;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '381px',
      md: '721px',
      lg: '981px',
      xl: '1181px',
    },
    borderRadius: {
      none: '0',
      sm: '6px',
      md: '12px',
      phone: '36px',
      full: '9999px',
    },
    boxShadow: {
      lift: '0 1px 2px rgba(11, 19, 36, 0.06), 0 22px 44px -22px rgba(11, 19, 36, 0.32)',
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      ...colors,
    },
    fontSize: {
      display: type(64, '1.2', '-0.025em', '700'),
      'display-phone': type(40, '1.25', '-0.025em', '700'),
      'display-narrow': type(36, '1.25', '-0.025em', '700'),
      heading: type(44, '1.3', '-0.02em', '650'),
      'heading-phone': type(30, '1.35', '-0.02em', '650'),
      'heading-minor': type(32, '1.3', '-0.015em', '650'),
      'heading-minor-phone': type(28, '1.3', '-0.015em', '650'),
      title: type(25, '1.45', '-0.01em', '650'),
      'title-phone': type(21, '1.45', '-0.01em', '650'),
      statement: type(22, '1.6', '-0.01em', '600'),
      'statement-phone': type(19, '1.6', '-0.01em', '600'),
      lead: type(19, '1.7', '0', '400'),
      'lead-phone': type(17, '1.65', '0', '400'),
      body: type(17, '1.75', '0', '400'),
      'body-phone': type(16, '1.7', '0', '400'),
      label: type(17, '1.5', '0', '600'),
      'field-value': type(17, '1.5', '0', '400'),
      small: type(16, '1.65', '0', '400'),
      'drawn-xs': type(12, '1.4', '0', '400'),
      'drawn-sm': type(13, '1.45', '0', '400'),
      'drawn-base': type(14, '1.45', '0', '400'),
      'drawn-title': type(17, '1.35', '-0.01em', '700'),
      'drawn-heading': type(22, '1.3', '-0.015em', '700'),
    },
    extend: {
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Apple SD Gothic Neo"',
          '"Noto Sans KR"',
          'sans-serif',
        ],
      },
      fontWeight: {
        heading: '650',
      },
      spacing: {
        '5.5': rem(22),
        '9.5': rem(38),
        '10.5': rem(42),
        '13.5': rem(54),
        '14.5': rem(58),
        '17': rem(68),
        '18': rem(72),
        '21': rem(84),
        '22': rem(88),
        '30': rem(120),
        '32.5': rem(130),
        '38': rem(152),
        '42': rem(168),
        '75': rem(300),
        '100': rem(400),
        '155': rem(620),
      },
      maxWidth: {
        page: '1240px',
        photo: '512px',
        form: '640px',
        heading: '16em',
        measure: '26em',
      },
      borderWidth: {
        '1.5': '1.5px',
        '6': '6px',
        '9': '9px',
      },
      outlineWidth: {
        '3': '3px',
      },
      outlineOffset: {
        '3': '3px',
      },
      transitionDuration: {
        '250': '250ms',
      },
      objectPosition: {
        photo: '50% 20%',
      },
      aspectRatio: {
        portrait: '4 / 5',
      },
      gridTemplateColumns: {
        opening: 'minmax(0, 500px) minmax(0, 1fr)',
        'opening-portrait': 'minmax(0, 1fr) auto',
        'row-4-7': '4fr 7fr',
        'row-4-8': '4fr 8fr',
        quote: '7fr 5fr',
        inquiry: '5fr 7fr',
        career: '128px 1fr',
        'career-phone': '96px 1fr',
      },
    },
  },
  plugins: [],
};

export default config;
