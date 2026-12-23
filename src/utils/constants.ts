export const PAGE_SIZE = 9;
export const WORDS_PER_MINUTE = 150;
export const BLOG_LOCALES: readonly string[] = ['ar'];

export const PAGE_LINKS: { key: string; href: string }[] = [
  { key: 'home', href: '/' },
  { key: 'services', href: '/#services' },
  { key: 'about', href: '/about' },
  { key: 'caseStudies', href: '/caseStudies' },
  { key: 'blog', href: '/blog' },
  { key: 'contact', href: '/contact' },
];

export const contactLinks = {
  whatsapp: 'https://wa.me/+201095909790',
  email: 'mailto:samirelshahat80@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samirmustafa10',
  other: 'https://www.instagram.com/samirmustafa59',
} as const;

export const sectors = ['ecommerce','services',  'saas'];

export const placeholderCases = Array.from({ length: 6 }, (_, index) => ({
  slug: `case-${index + 1}`,
  industry: '[Industry]',
  title: '[Case study title]',
  summary: '[One-line summary]',
  result: '[+000% traffic]',
}));

// About & Experiences
export const roles = [
  {
    company: 'Vitrin Clinic',
    role: 'SEO Specialist',
    period: 'Oct 2025 – Present',
    location: 'Istanbul',
  },
  {
    company: 'Social Buzz',
    role: 'SEO Specialist',
    period: 'Apr 2025 – Present',
    location: 'Saudi Arabia',
  },
  {
    company: 'Entag',
    role: 'SEO Specialist',
    period: 'Aug 2025 – Mar 2026',
    location: 'New Cairo',
  },
  {
    company: 'Goal Makers',
    role: 'Senior SEO Specialist',
    period: 'Jul 2023 – Dec 2025',
    location: 'Mansoura',
  },
];

export const moreRoles = [
  {
    company: 'Luxury Secrets Co',
    role: 'Senior SEO',
    period: 'Oct 2024 – Jul 2025',
    location: 'Saudi Arabia',
  },
  {
    company: 'Tasweeqa',
    role: 'SEO Specialist',
    period: 'Oct 2024 – Dec 2024',
    location: 'Cairo',
  },
  {
    company: 'Vamic',
    role: 'Senior SEO',
    period: 'Feb 2024 – Oct 2024',
    location: 'Riyadh',
  },
  {
    company: 'Larochell',
    role: 'SEO Specialist',
    period: 'May 2023 – Jun 2024',
    location: 'Riyadh',
  },
  {
    company: 'Shawahid Industrial Roads',
    role: 'Digital Marketing Specialist',
    period: 'Jan 2024 – May 2024',
    location: 'Riyadh',
  },
  {
    company: 'TargetLines',
    role: 'SEO Specialist',
    period: 'Jul 2021 – Jun 2022',
    location: 'Mansoura',
  },
  {
    company: 'Connect Egypt',
    role: 'Social Media Marketing Specialist',
    period: 'Mar 2021 – Aug 2021',
    location: 'Mansoura',
  },
];

// Blogs
export const placeholderPosts = Array.from({ length: 6 }, (_, index) => ({
  slug: `post-${index + 1}`,
  category: '[Category]',
  title: '[Article title]',
  excerpt: '[Short excerpt of the article]',
  date: '2026-01-15',
  minutes: 5,
}));

//
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;

//
export const SITE_URL =
  process.env.NEXT_PUBLIC_DOMAIN_URL ?? 'https://samir-elshahat.vercel.app';

export const BUCKET = 'images';
