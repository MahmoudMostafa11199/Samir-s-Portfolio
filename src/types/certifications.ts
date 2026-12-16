//
export type CertificationType = {
  id: string;
  name_en: string;
  name_ar: string | null;
  issuer: string | null;
  image: string | null;
  year: number | null;
  sort_order: number;
  published: boolean;
  created_at: string;
};

//
export type Certification = {
  id: string;
  name: string;
  issuer: string;
  image: string;
  year: number;
};
