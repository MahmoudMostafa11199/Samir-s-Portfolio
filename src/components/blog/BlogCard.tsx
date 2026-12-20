import { Link } from '@/i18n/navigation';
import { ArrowRightIcon } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';

type BlogCardProps = {
  post: {
    slug: string;
    category: string;
    title: string;
    excerpt: string;
    date: string;
    minutes: number;
  };
};

export default function BlogCard({ post }: BlogCardProps) {
  const t = useTranslations('Blog');
  const format = useFormatter();

  return (
    <article className="group relative overflow-hidden rounded-xl border border-line bg-card transition-colors duration-200 hover:border-accent">
      <div className="mono flex h-45 items-center justify-center border-b border-line bg-placeholder text-[13px] text-muted">
        {t('cover')}
      </div>

      <div className="p-5.5">
        <p className="mb-1.5 text-xs tracking-widest text-muted uppercase rtl:tracking-normal">
          {post.category}
        </p>
        <h3 className="mb-2 text-xl leading-7 font-semibold">{post.title}</h3>
        <p className="text-sm leading-5.5 text-muted">{post.excerpt}</p>

        <p className="mt-5 mb-4.5 flex items-center gap-2 text-[13px] text-muted">
          <time dateTime={post.date}>
            {format.dateTime(new Date(post.date), { dateStyle: 'medium' })}
          </time>
          <span aria-hidden="true">·</span>
          <span>{t('minRead', { minutes: post.minutes })}</span>
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-accent transition-all duration-200 group-hover:gap-3 after:absolute after:inset-0"
        >
          {t('readArticle')}
          <ArrowRightIcon size={16} className="rtl:-scale-x-100" />
        </Link>
      </div>
    </article>
  );
}
