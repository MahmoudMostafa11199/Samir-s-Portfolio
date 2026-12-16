import { getSiteSettings } from '@/libs/apiSetting';
import { Setting, SiteSettingsType } from '@/types/setting';
import { contactLinks } from './constants';
import { Locale } from '@/types/types';

export const localizeSiteSettings = (
  data: SiteSettingsType,
  locale: Locale,
): Setting => {
  return {
    name: data[`name_${locale}`] ?? '',
    headline: data[`headline_${locale}`] ?? '',
    tagline: data[`tagline_${locale}`] ?? [],
    summary: data[`summary_${locale}`] ?? '',
    aboutShort: data[`about_short_${locale}`] ?? '',
    aboutLong: (data[`about_long_${locale}`] ?? '')
      ?.split(/\r?\n\r?\n/)
      .filter(Boolean),
    industries: data[`industries_${locale}`] ?? [],
    stats: data.stats.map((stat) => ({
      value: stat.value,
      label: stat[`label_${locale}`],
    })),
    whatsapp: data.whatsapp ?? null,
    email: data.email ?? null,
    linkedin: data.linkedin ?? null,
    other: data.other ?? null,
    phone: data.phone ?? null,
    photoUrl: data.photo_url ?? null,
  };
};

//
export const getContactHrefs = async () => {
  const data = await getSiteSettings();

  return {
    whatsapp: data?.whatsapp
      ? `https://wa.me/${data.whatsapp.replace(/\D/g, '')}`
      : contactLinks.whatsapp,
    email: data?.email ? `mailto:${data.email}` : contactLinks.email,
    linkedin: data?.linkedin || contactLinks.linkedin,
    other: data?.other || contactLinks.other,
  };
};
