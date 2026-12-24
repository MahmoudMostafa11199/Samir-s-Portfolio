'use client';

import { Button } from '@/components/ui/Button';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { startTransition } from 'react';

type Props = { reset: () => void };

export default function Error({ reset }: Props) {
  const t = useTranslations('Errors');
  const router = useRouter();

  const retry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <section className="container py-32 text-center">
      <h1 className="text-3xl font-semibold">{t('errorTitle')}</h1>

      <p className="mt-3 mb-8 text-muted">{t('errorBody')}</p>

      <Button type="button" onClick={retry} className="justify-self-center">
        {t('retry')}
      </Button>
    </section>
  );
}
