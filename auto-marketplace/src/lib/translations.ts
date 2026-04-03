import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { defaultLocale, locales, messages, type Locale } from '@/src/i18n/request';

function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((current, key) => current?.[key], obj) || path;
}

function interpolate(text: string, params?: Record<string, any>): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (_, key) => String(params[key] ?? `{${key}}`));
}

export function useTranslations(namespace?: string) {
  const pathname = usePathname();

  const locale = useMemo(() => {
    const match = pathname.match(/^\/([a-z]{2})/);
    const candidate = match ? match[1] : defaultLocale;
    return (locales.includes(candidate as Locale) ? candidate : defaultLocale) as Locale;
  }, [pathname]);

  const t = (key: string, params?: Record<string, any> | string, defaultValue?: string): string => {
    const fullKey = namespace ? `${namespace}.${key}` : key;
    const value = getNestedValue(messages[locale] || messages.en, fullKey);
    const result = value || defaultValue || key;
    
    // If params is a string, it's the old signature (key, defaultValue) - ignore it for now
    if (typeof params === 'string') {
      return result;
    }
    
    // Otherwise interpolate with params
    return interpolate(result, params);
  };

  return t;
}
