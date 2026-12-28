import { Analytics } from '@vercel/analytics/next';
import { Metadata } from 'next';
import * as React from 'react';

import '@/styles/globals.css';

import Navbar from '@/components/Navbar';

import { siteConfig } from '@/constant/config';
import { mainFont } from '@/constant/fonts';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  robots: { index: true, follow: true },
  icons: { icon: { url: '/favicon/icon.svg', type: 'image/svg+xml' } },
  applicationName: 'Amel Portfolio',
  authors: [{ name: 'Ratna Amalia Azzahra', url: siteConfig.url }],
  creator: 'Ratna Amalia Azzahra',
  manifest: `/favicon/site.webmanifest`,
  openGraph: {
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.title,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/share/home.png',
        width: 1200,
        height: 630,
        alt: `I'm Amel. ${siteConfig.intro}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={mainFont.variable}>
      <body>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
