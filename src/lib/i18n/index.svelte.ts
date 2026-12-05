import { defaultLocale, type Locale, isValidLocale, messages } from './locales';

let _locale: Locale = $state(defaultLocale);

export function getLocale(): Locale {
  return _locale;
}

// Remembers the visitor's choice for `/`. It does not re-render: a page's language comes from its URL.
export function saveLocale(locale: Locale) {
  if (typeof document !== 'undefined') {
    document.cookie = `locale=${locale};path=/;max-age=${60 * 60 * 24 * 365}`;
  }
}

// Applies the locale resolved on the server (cookie, then Accept-Language).
export function initLocale(locale: string) {
  if (isValidLocale(locale)) _locale = locale;
}

function lookup(path: string, locale: Locale): string {
  const msgs = messages[locale] ?? messages[defaultLocale];
  const keys = path.split('.');
  let val: any = msgs;
  for (const key of keys) {
    val = val?.[key];
  }
  return typeof val === 'string' ? val : path;
}

function lookupRaw(path: string, locale: Locale): any {
  const msgs = messages[locale] ?? messages[defaultLocale];
  const keys = path.split('.');
  let val: any = msgs;
  for (const key of keys) {
    val = val?.[key];
  }
  return val;
}

export function t(path: string): string {
  return lookup(path, _locale);
}

export function tRaw(path: string): any {
  return lookupRaw(path, _locale);
}
