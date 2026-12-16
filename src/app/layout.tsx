import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { colors } from '../../tailwind.config';
import './globals.css';

export const metadata: Metadata = {
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: colors.brand,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className="scroll-pt-20 motion-safe:scroll-smooth">
      <body className="bg-ground font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
