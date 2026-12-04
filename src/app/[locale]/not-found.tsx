'use client';

import { Button } from '@/components/ui/Button';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('NotFound');
  const router = useRouter();

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-8xl font-bold text-accent sm:text-9xl">
        404
      </p>
      <h1 className="mt-6 text-2xl font-semibold text-(--ink) sm:text-3xl">
        {t('title')}
      </h1>
      <p className="mt-3 max-w-md text-muted">{t('description')}</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button to="/" variant="primary">
          {t('home')}
        </Button>

        <Button variant="outline" type="button" onClick={() => router.back()}>
          {t('back')}
        </Button>
      </div>
    </main>
  );
}
