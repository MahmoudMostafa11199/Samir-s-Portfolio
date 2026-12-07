import { TestimonialsType } from '@/types/testimonials';

type Props = { item: TestimonialsType };

export default function QuoteCard({ item }: Props) {
  const subtitle = [item.role, item.company].filter(Boolean).join(' · ');

  return (
    <article className="mx-auto w-full max-w-180 rounded-xl border border-line bg-card p-7.5 transition-colors duration-200 hover:border-accent">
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
