import { Locale } from '@/types/types';
import { supabase } from './supabase';
import { Certification, CertificationType } from '@/types/certifications';

//
export const normalizeCertification = (
  row: CertificationType,
  locale: Locale,
) => {
  return {
    id: row.id,
    name: row[`name_${locale}`] ?? '',
    issuer: row.issuer || '',
    image: row.image || '',
    year: row.year || 0,
  };
};

//
export const getCertifications = async (
  locale: Locale,
): Promise<Certification[]> => {
  const { data, error } = await supabase
    .from('certifications')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return (data ?? [])
    .map((cert) => normalizeCertification(cert, locale))
    .filter((c) => c.name);
};
