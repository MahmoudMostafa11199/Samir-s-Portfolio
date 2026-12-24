import { CaseStudy, CaseStudyType, MetricType } from '@/types/case-studies';
import { Locale } from '@/types/types';
import { cache } from 'react';
import { supabase } from './supabase';
import { createPicker, pickField } from '@/utils/helpers';
import { PAGE_SIZE } from '@/utils/constants';

//
const normalizeCase = (row: CaseStudyType, locale: Locale): CaseStudy => {
  const pick = createPicker(locale);

  const metrics: MetricType[] = Array.isArray(row.metrics) ? row.metrics : [];

  return {
    id: row.id,
    slug: row.slug,
    title: pickField(row, 'title', locale),
    client: pickField(row, 'client', locale),
    industry: pickField(row, 'industry', locale),
    role: pickField(row, 'role', locale),
    summary: pickField(row, 'summary', locale),
    testimonialQuote: pickField(row, 'testimonial_quote', locale),
    testimonialAuthor: pickField(row, 'testimonial_author', locale),
    images: row.images ?? [],
    sourceTool: row.source_tool ?? '',
    headline: pickField(row, 'headline', locale),
    period: pickField(row, 'period', locale),
    attributionCheck: Boolean(row.attribution_check),
    metrics: metrics.map((m) => ({
      value: pick(m.value_en, m.value_ar),
      label: pick(m.label_en, m.label_ar),
    })),
    context: pickField(row, 'context', locale),
    result: pickField(row, 'result', locale),
  };
};

//
export const getCaseStudiesCount = async () => {
  const { count, error } = await supabase
    .from('case_studies')
    .select('id', { count: 'exact', head: true })
    .eq('published', true);

  if (error || count === null) {
    console.error(error ?? 'count is null');
    throw new Error('Failed to load case studies count');
  }

  return count ?? 0;
};

//
export const getCaseStudies = cache(
  async (
    locale: Locale,
    page: number | null = null,
  ): Promise<{ data: CaseStudy[]; count: number | null }> => {
    //
    let query = supabase
      .from('case_studies')
      .select('*', { count: 'exact' })
      .eq('published', true)
      .order('sort_order', { ascending: true });

    //
    if (page) {
      const from = (page - 1) * PAGE_SIZE;
      query = query.range(from, from + PAGE_SIZE - 1);
    }

    //
    const { data, count, error } = await query;

    if (error) {
      console.error(error);
      throw new Error('Failed to load case studies');
    }

    return {
      data: (data ?? []).map((row) => normalizeCase(row, locale)),
      count,
    };
  },
);

//
export const getCaseStudyBySlug = cache(
  async (slug: string, locale: Locale): Promise<CaseStudy | null> => {
    const { data, error } = await supabase
      .from('case_studies')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();

    if (error) {
      console.error(error);
      throw new Error('Failed to load case studies');
    }

    return data ? normalizeCase(data, locale) : null;
  },
);
