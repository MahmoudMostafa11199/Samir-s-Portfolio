import { CaseStudy, CaseStudyType, MetricType } from '@/types/case-studies';
import { Locale } from '@/types/types';
import { cache } from 'react';
import { supabase } from './supabase';

//
const normalizeCase = (row: CaseStudyType, locale: Locale): CaseStudy => {
  const pick = (en: string | null, ar: string | null) =>
    (locale === 'ar' ? ar?.trim() || en?.trim() : en?.trim()) ?? '';

  const metrics: MetricType[] = Array.isArray(row.metrics) ? row.metrics : [];

  return {
    id: row.id,
    slug: row.slug,
    title: pick(row.title_en, row.title_ar),
    client: pick(row.client_en, row.client_ar),
    industry: pick(row.industry_en, row.industry_ar),
    role: pick(row.role_en, row.role_ar),
    summary: pick(row.summary_en, row.summary_ar),
    testimonialQuote: pick(row.testimonial_quote_en, row.testimonial_quote_ar),
    imageMain: row.image_main ?? '',
    sourceTool: row.source_tool ?? '',
    headline: pick(row.headline_en, row.headline_ar),
    period: pick(row.period_en, row.period_ar),
    attributionCheck: Boolean(row.attribution_check),
    metrics: metrics.map((m) => ({
      value: m.value,
      label: pick(m.label_en, m.label_ar),
    })),
    context: pick(row.context_en, row.context_ar),
    result: pick(row.result_en, row.result_ar),
  };
};

//
export const getCaseStudies = cache(
  async (locale: Locale): Promise<CaseStudy[]> => {
    const { data, error } = await supabase
      .from('case_studies')
      .select('*')
      .eq('published', true)
      .order('sort_order', { ascending: true });

    if (error) {
      console.error(error);
      return [];
    }

    return (data ?? []).map((row) => normalizeCase(row, locale));
  },
);
