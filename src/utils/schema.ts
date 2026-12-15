import { Setting } from '@/types/setting';

const SITE_URL =
  process.env.NEXT_PUBLIC_DOMAIN_URL ?? 'https://samir-elshahat.vercel.app';

export function buildPersonSchema(
  locale: 'en' | 'ar',
  settings: Setting | null,
) {
  const ar = locale === 'ar';

  return {
    '@context': 'https://schema.org',

    '@type': 'Person',

    name: settings?.name || (ar ? 'سمير مصطفى' : 'Samir Mustafa'),

    jobTitle: settings?.headline || (ar ? 'أخصائي SEO' : 'SEO Specialist'),

    url: `${SITE_URL}/${locale}`,

    image: settings?.photoUrl || `${SITE_URL}/images/samir.webp`,

    worksFor: {
      '@type': 'Organization',
      name: 'Vitrin Clinic',
    },

    sameAs: [
      settings?.linkedin || 'https://www.linkedin.com/in/samirmustafa10',
      settings?.other || 'https://www.instagram.com/samirmustafa59',
    ],
  };
}
