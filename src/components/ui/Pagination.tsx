'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Reveal } from './Reveal';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const createPageHref = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    return `${pathname}?${params.toString()}`;
  };

  //
  const arrowClass =
    'flex size-9 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800 transition-colors hover:border-accent hover:text-accent';
  const disabledClass = 'pointer-events-none opacity-40';

  return (
    <Reveal>
      <div className="flex items-center justify-center gap-2 mt-12">
        <Link
          href={createPageHref(Math.max(1, currentPage - 1))}
          aria-disabled={currentPage === 1}
          className={`${arrowClass} ${currentPage === 1 ? disabledClass : ''}`}
        >
          <ChevronLeftIcon className="size-4 rtl:rotate-180" />
        </Link>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Link
            key={p}
            href={createPageHref(p)}
            aria-current={p === currentPage ? 'page' : undefined}
            className={`mono flex size-9 items-center justify-center rounded-lg border text-sm font-medium transition-colors ${
              p === currentPage
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-accent'
            }`}
          >
            {p}
          </Link>
        ))}

        <Link
          href={createPageHref(Math.min(totalPages, currentPage + 1))}
          aria-disabled={currentPage === totalPages}
          className={`${arrowClass} ${currentPage === totalPages ? disabledClass : ''}`}
        >
          <ChevronRightIcon className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </Reveal>
  );
}
