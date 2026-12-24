import { Experience, ExperienceType } from '@/types/experiences';
import { Locale } from '@/types/types';
import { supabase } from './supabase';
import { formatPeriod } from '@/utils/helpers';

//
export const normalizeExperience = (row: ExperienceType, locale: Locale) => {
  const period: string = formatPeriod(row.start_date, row.end_date, locale);

  return {
    id: row.id,
    role: row[`role_${locale}`] || '',
    company: row.company,
    location: row[`location_${locale}`] || '',
    period,
    achievment: row[`achievment_${locale}`] || [],
    tag: row[`tag_${locale}`] || [],
  };
};

//
export const getExperiences = async (locale: Locale): Promise<Experience[]> => {
  const { data, error } = await supabase
    .from('experiences')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error(error);
    throw new Error('Failed to load experiences');
  }

  return (data ?? []).map((exp) => normalizeExperience(exp, locale));
};
