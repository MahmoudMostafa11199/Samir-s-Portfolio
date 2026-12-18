import { cache } from 'react';
import { supabase } from './supabase';
import { Setting, SiteSettingsType } from '@/types/setting';
import { Locale } from '@/types/types';

export const localizeSiteSettings = (
  data: SiteSettingsType,
  locale: Locale,
): Setting => {
  return {
    name: data[`name_${locale}`] ?? '',
    name_en: data.name_en ?? '',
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

export const getSiteSettings = cache(
  async (locale: Locale): Promise<Setting | null> => {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .single();

    if (error) {
      console.error(error);
      return null;
    }

    return localizeSiteSettings(data, locale);
  },
);
