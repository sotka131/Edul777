import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { AppProvider } from '@/src/lib/context';

const locales = ['en', 'ru', 'hy'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  console.log('Layout locale from params:', locale);

  if (!locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });
  console.log('Messages loaded for locale:', locale, 'keys:', Object.keys(messages));

  return (
    <NextIntlClientProvider messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
