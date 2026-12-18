export type ExperienceType = {
  id: string;
  role_en: string | null;
  role_ar: string | null;
  company: string;
  location_en: string | null;
  location_ar: string | null;
  start_date: string;
  end_date: string | null;
  achievment_en: string[] | null;
  achievment_ar: string[] | null;
  tag_en: string[] | null;
  tag_ar: string[] | null;
  sort_order: number;
  published: boolean;
  created_at: string;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  achievment: string[];
  tag: string[];
};
