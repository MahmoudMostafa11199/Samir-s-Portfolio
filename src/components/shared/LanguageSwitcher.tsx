'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { useLocale } from 'next-intl';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === 'en' ? 'ar' : 'en';

  return (
    <Link
      href={pathname}
      locale={nextLocale}
      hrefLang={nextLocale}
      lang={nextLocale}
      aria-label={locale === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
      className="mono flex h-9.5 items-center rounded-lg border border-line bg-card px-3.5 text-xs text-ink transition-colors duration-200 hover:text-accent"
    >
      {locale === 'en' ? 'AR' : 'EN'}
    </Link>
  );
}
