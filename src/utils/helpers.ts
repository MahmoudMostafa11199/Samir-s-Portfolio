import { getSiteSettings } from '@/libs/apiSetting';
import { contactLinks } from './constants';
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
  en: string | null,
  ar: string | null,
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
