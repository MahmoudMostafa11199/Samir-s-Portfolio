import { ArrowLeftIcon } from 'lucide-react';
import { getFormatter, getTranslations } from 'next-intl/server';
import { Button } from '../ui/Button';

type Props = {
  post: {
    slug: string;
    category: string;
    title: string;
    excerpt: string;
    date: string;
    minutes: number;
  };
};

export default async function BlogHeader({ post }: Props) {
  const t = await getTranslations('Blog');
  const format = await getFormatter();

  return (
    <section className="container pt-17.5 pb-12">
      <Button
        to="/blog"
        variant="text"
        className="mb-12 min-h-0 px-0 hover:gap-3 md:mb-18 justify-self-start"
      >
        <ArrowLeftIcon size={18} className="rtl:-scale-x-100" />
        {t('back')}
      </Button>

      <p className="eyebrow">{post.category}</p>
      <h1 className="max-w-212.5 text-[38px] leading-11.25 font-semibold tracking-[-1.5px] md:text-5xl md:leading-13.5 rtl:tracking-normal">
        {post.title}
      </h1>

      <p className="mt-4.5 flex items-center gap-2 text-sm text-muted">
        <time dateTime={post.date}>
          {format.dateTime(new Date(post.date), { dateStyle: 'long' })}
        </time>
        <span aria-hidden="true">·</span>
        <span>{t('readTime', { minutes: post.minutes })}</span>
      </p>
    </section>
  );
}
