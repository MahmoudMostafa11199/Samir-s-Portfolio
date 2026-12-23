import { getSiteSettings } from '@/libs/apiSetting';
import {
  BUCKET,
  contactLinks,
  SUPABASE_URL,
  WORDS_PER_MINUTE,
} from './constants';
import { Locale } from '@/types/types';
import { getLocale } from 'next-intl/server';

//
export const getContactHrefs = async () => {
  const locale = (await getLocale()) as Locale;
  const data = await getSiteSettings(locale);

  return {
    whatsapp: data?.whatsapp
      ? `https://wa.me/${data.whatsapp.replace(/\D/g, '')}`
      : contactLinks.whatsapp,
    email: data?.email ? `mailto:${data.email}` : contactLinks.email,
    linkedin: data?.linkedin || contactLinks.linkedin,
    other: data?.other || contactLinks.other,
  };
};

// /-----------------------------------
//
export const formatMonthYear = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === 'ar' ? 'ar-u-nu-latn' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
//
export const formatPeriod = (
  start: string,
  end: string | null,
  locale: Locale,
) => {
  const from = formatMonthYear(start, locale);
  const to = end
    ? formatMonthYear(end, locale)
    : locale === 'ar'
      ? 'حتى الآن'
      : 'Present';

  return `${from} – ${to}`;
};

// /-----------------------------------
// Returns the text in the current locale
export const pickLocalized = (
  en: string | null | undefined,
  ar: string | null | undefined,
  locale: Locale,
) => {
  const value = locale === 'ar' ? ar?.trim() || en?.trim() : en?.trim();
  return value ?? '';
};
// Returns a picker bound to one locale ( Use it when a file localizes many fields, so the locale is passed once.)
export const createPicker = (locale: Locale) => {
  return (en: string | null, ar: string | null) =>
    pickLocalized(en, ar, locale);
};
// Safer alternative to passing en/ar by hand: the key can't be swapped, and it reads the _en / _ar columns straight off the row.
export const pickField = <T extends Record<string, unknown>>(
  row: T,
  key: string,
  locale: Locale,
) =>
  pickLocalized(
    row[`${key}_en`] as string | null | undefined,
    row[`${key}_ar`] as string | null | undefined,
    locale,
  );

//
export function getImageUrl(path?: string | null, fallback?: string | null) {
  if (!path) return fallback;
  if (/^https?:\/\//.test(path)) return path;

  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}${clean}`;
}

//
export function getReadTime(content: string | null | undefined) {
  const words = content?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
