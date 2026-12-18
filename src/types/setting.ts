export type StatType = {
  value: string;
  label_en: string;
  label_ar: string;
};

export type SiteSettingsType = {
  id: number;
  name_en?: string;
  name_ar?: string;
  headline_en?: string;
  headline_ar?: string;
  tagline_en: string[];
  tagline_ar: string[];
  summary_en?: string;
  summary_ar?: string;
  about_short_en?: string;
  about_short_ar?: string;
  about_long_en?: string;
  about_long_ar?: string;
  industries_en: string[];
  industries_ar: string[];
  stats: StatType[];
  whatsapp?: string;
  email?: string;
  linkedin?: string;
  other?: string;
  phone?: string;
  photo_url?: string;
  updated_at: string;
};

export type Stat = { value: string; label: string };

export type Setting = {
  name: string;
  name_en: string;
  headline: string;
  tagline: string[];
  summary: string;
  aboutShort: string;
  aboutLong: string[];
  industries: string[];
  stats: Stat[];
  whatsapp: string | null;
  email: string | null;
  linkedin: string | null;
  other: string | null;
  phone: string | null;
  photoUrl: string | null;
};
