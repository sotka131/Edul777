import { getRequestConfig } from 'next-intl/server';

// Import all messages statically
import en from '../../messages/en.json';
import ru from '../../messages/ru.json';
import hy from '../../messages/hy.json';

export const locales = ['en', 'ru', 'hy'] as const;
export type Locale = typeof locales[number];
export const defaultLocale: Locale = 'en';

export const messages = { en, ru, hy };

export default getRequestConfig(async ({ locale }) => {
  const validLocale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;

  return {
    locale: validLocale,
    messages: messages[validLocale] as any
  };
});
