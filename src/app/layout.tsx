import type { Metadata, Viewport } from 'next';

// Self-hosted fonts, so there's no request to Google Fonts at runtime.
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/space-grotesk/latin-400.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import '@fontsource/space-grotesk/latin-700.css';
import '@fontsource/space-mono/latin-400.css';
import '@fontsource/space-mono/latin-700.css';

import './globals.css';
import { THEME_COLOR, themeInitScript } from '@/lib/theme';

/** Set NEXT_PUBLIC_SITE_URL in Vercel if you move to a custom domain. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ipsitarao.vercel.app';

const TITLE = 'Ipsita Rao · Full-stack developer';
const DESCRIPTION =
  'Ipsita Rao is a full-stack developer in New York City and Jersey City building production web and mobile applications in React, TypeScript and Node.js, including AI features built on LLM APIs.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Ipsita Rao',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR.dark },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script changes data-theme before React hydrates, so React
    // is told not to warn about that one attribute.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
