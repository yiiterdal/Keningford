// app/layout.tsx
import './globals.css';
import SiteChrome from './components/SiteChrome';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import JsonLd from './components/JsonLd';
import ApolloTracker from './components/ApolloTracker';
import { inter, playfair } from './fonts';
import { organizationSchema } from './lib/json-ld';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from './lib/site';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Strategic Capital Advisory & Financial Services`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Partnering with institutional investors and leading companies to deliver customized capital solutions. Expert M&A advisory, capital raising, strategic financing, and investor relations services.',
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'finance',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Strategic Capital Advisory & Financial Services`,
    description:
      'Partnering with institutional investors and leading companies to deliver customized capital solutions. Expert M&A advisory, capital raising, strategic financing, and investor relations services.',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Strategic Capital Advisory & Financial Services`,
    description:
      'Partnering with institutional investors and leading companies to deliver customized capital solutions.',
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://app.cal.com" />
        <link rel="dns-prefetch" href="https://assets.apollo.io" />
        <link rel="dns-prefetch" href="https://aplo-evnt.com" />
        <ApolloTracker />
      </head>
      <body className="min-h-screen flex flex-col bg-white font-sans antialiased">
        <JsonLd data={organizationSchema} />
        <SmoothScrollProvider>
          <SiteChrome>{children}</SiteChrome>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
