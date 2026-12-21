export type MetricType = {
  value_en: string;
  value_ar: string;
  label_en: string;
  label_ar: string;
};
export type CaseStudyType = {
  id: string;
  slug: string;
  title_en: string | null;
  title_ar: string | null;
  client_en: string | null;
  client_ar: string | null;
  industry_en: string | null;
  industry_ar: string | null;
  role_en: string | null;
  role_ar: string | null;
  summary_en: string | null;
  summary_ar: string | null;

  testimonial_quote_en: string | null;
  testimonial_quote_ar: string | null;
  testimonial_author_en: string | null;
  testimonial_author_ar: string | null;

  images: string[] | null;

  source_tool: string | null;
  headline_en: string | null;
  headline_ar: string | null;
  period_en: string | null;
  period_ar: string | null;
  attribution_check: boolean | null;
  metrics: MetricType[] | null;

  context_en: string | null;
  context_ar: string | null;
  result_en: string | null;
  result_ar: string | null;

  sort_order: number;
  published: boolean;
  created_at: string;
};

export type Metric = {
  value: string;
  label: string;
};
export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  role: string;
  summary: string;
  testimonialQuote: string;
  testimonialAuthor: string;
  images: string[];
  sourceTool: string;
  headline: string;
  period: string;
  attributionCheck: boolean;
  metrics: Metric[];
  context: string;
  result: string;
};
