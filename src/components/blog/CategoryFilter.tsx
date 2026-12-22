'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { Category } from '@/types/blog-post';
import { useTranslations } from 'next-intl';

export default function CategoryFilter({
  categories,
}: {
  categories: Category[];
}) {
  const pathname = usePathname();
  const t = useTranslations('Blog');

  //
  const active = 'rounded-full bg-accent px-4 py-2 text-sm text-white';
  const idle =
    'rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent';

  return (
    <div className="container flex flex-wrap gap-2 py-8">
      <Link href="/blog" className={pathname === '/blog' ? active : idle}>
        {t('all')}
      </Link>

      {categories.map((c) => {
        const href = `/blog/category/${c.slug}`;
        return (
          <Link
            key={c.id}
            href={href}
            className={pathname === href ? active : idle}
          >
            {c.name}
          </Link>
        );
      })}
    </div>
  );
}
