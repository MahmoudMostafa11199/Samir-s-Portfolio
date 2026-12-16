export type EducationType = {
  id: string;
  degree_en: string | null;
  degree_ar: string | null;
  field_en: string | null;
  field_ar: string | null;
  institution_en: string | null;
  institution_ar: string | null;
  start_year: number | null;
  end_year: number | null;
  sort_order: number;
  published: boolean;
  created_at: string;
};

export type Education = {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
};
