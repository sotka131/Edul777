import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

// Import translations directly
import en from '../../messages/en.json';
import ru from '../../messages/ru.json';
import hy from '../../messages/hy.json';

type Locale = 'en' | 'ru' | 'hy';

const locales: Locale[] = ['en', 'ru', 'hy'];
const messages: Record<Locale, typeof en> = { en, ru, hy };

export const defaultLocale: Locale = 'en';

export default getRequestConfig(async ({ locale }) => {
  const loc = locale as Locale;
  if (!locales.includes(loc)) notFound();

  return {
    locale: loc,
    messages: messages[loc]
  };
});
