import { Locale } from '@/types/types';
import { Education, EducationType } from '../types/educations';
import { supabase } from './supabase';

//
export const normalizeEducation = (row: EducationType, locale: Locale) => {
  const ar = locale === 'ar';

  const period = row.start_year
    ? `${row.start_year} – ${row.end_year ?? (ar ? 'الآن' : 'Present')}`
    : '';

  return {
    id: row.id,
    degree: row[`degree_${locale}`] ?? '',
    field: row[`field_${locale}`] ?? '',
    institution: row[`institution_${locale}`] ?? '',
    period,
  };
};

//
export const getEducations = async (locale: Locale): Promise<Education[]> => {
  const { data, error } = await supabase
    .from('education')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return (data ?? []).map((edu) => normalizeEducation(edu, locale));
};
