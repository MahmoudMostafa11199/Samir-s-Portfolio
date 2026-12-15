const SITE_URL =
  process.env.NEXT_PUBLIC_DOMAIN_URL ?? 'https://samir-elshahat.vercel.app';

export function buildPersonSchema(locale: 'en' | 'ar') {
  return {
    '@context': 'https://schema.org',

    '@type': 'Person',

    name: locale === 'ar' ? 'سمير مصطفى' : 'Samir Mustafa',

    jobTitle: locale === 'ar' ? 'أخصائي SEO' : 'SEO Specialist',

    url: `${SITE_URL}/${locale}`,

    image: `${SITE_URL}/samir.webp`,

    worksFor: {
      '@type': 'Organization',
      name: 'Vitrin Clinic',
    },

    sameAs: [
      'https://www.linkedin.com/in/samirmustafa10',
      'https://wa.me/+201095909790',
      'mailto:samirelshahat80@gmail.com',
      'https://www.instagram.com/samirmustafa59',
    ],
  };
}
