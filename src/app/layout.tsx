import type { Metadata, Viewport } from 'next';
// Self-hosted fonts (no runtime request to Google Fonts).
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/space-grotesk/latin-400.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import '@fontsource/space-grotesk/latin-700.css';
import '@fontsource/space-mono/latin-400.css';
import '@fontsource/space-mono/latin-700.css';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ipsitarao.vercel.app';
const DESCRIPTION =
  'Ipsita Rao is a full-stack developer in New York City and Jersey City building production web and mobile applications in React, TypeScript and Node.js, including AI features built on LLM APIs.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Ipsita Rao · Full-stack developer',
  description: DESCRIPTION,
  openGraph: {
    title: 'Ipsita Rao · Full-stack developer',
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Ipsita Rao',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#F4EEE4' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
