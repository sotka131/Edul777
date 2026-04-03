import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import '../globals.css';

const locales = ['en', 'ru', 'hy'];

export const metadata: Metadata = {
  metadataBase: new URL('https://auto-marketplace.vercel.app'),
  title: {
    default: 'AutoMarket - Buy & Sell Cars Online',
    template: '%s | AutoMarket',
  },
  description: 'Premium automotive marketplace for buying and selling cars. Find your perfect vehicle with verified sellers.',
  keywords: ['cars', 'auto', 'marketplace', 'buy', 'sell', 'vehicles'],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://auto-marketplace.vercel.app',
    siteName: 'AutoMarket',
    title: 'AutoMarket - Buy & Sell Cars Online',
    description: 'Premium automotive marketplace for buying and selling cars',
  },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!locales.includes(lang)) {
    notFound();
  }

  const messages = await getMessages({ locale: lang });

  return (
    <html lang={lang} dir={lang === 'hy' ? 'ltr' : 'ltr'}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
