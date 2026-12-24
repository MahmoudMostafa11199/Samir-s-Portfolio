import { Locale } from '@/types/types';
import { supabase } from './supabase';
import { TestimonialsType } from '@/types/testimonials';

const mapToTestimonial = (row: TestimonialsType, locale: Locale) => {
  return {
    id: row.id as string,
    quote: row[`quote_${locale}`],
    author: row[`author_${locale}`],
    role: row[`role_${locale}`],
    company: row[`company_${locale}`],
  };
};

export const getTestimonials = async (locale: Locale) => {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error(error);
    throw new Error('Failed to load testimonials');
  }

  return (data ?? []).map((t) => mapToTestimonial(t, locale));
};
