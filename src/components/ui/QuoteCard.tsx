import { cn } from '@/libs/utils';
import { TestimonialsType } from '@/types/testimonials';

type Props = { item: TestimonialsType; single?: boolean };

export default function QuoteCard({ item, single = false }: Props) {
  const subtitle = [item.role, item.company].filter(Boolean).join(' · ');

  const border = single ? 'border-s-4 border-accent' : 'border border-line';

  return (
    <article
      className={cn(
        'mx-auto w-full max-w-180 rounded-xl bg-card p-7.5 transition-colors duration-200 hover:border-accent',
        border,
      )}
    >
      <span
        aria-hidden="true"
        className="mono text-[42px] leading-none text-accent"
      >
        “
      </span>
      <blockquote className="mt-3.5 mb-7 text-lg leading-7">
        {item.quote}
      </blockquote>
      <div className="mt-auto text-sm leading-5.5">
        <p className="font-semibold">{item.author}</p>
        {subtitle && <p className="text-muted">{subtitle}</p>}
      </div>
    </article>
  );
}
