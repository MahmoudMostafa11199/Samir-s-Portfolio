import { Link } from '@/i18n/navigation';

type Props = {
  title?: string;
  body: string;
  href?: string;
  linkLabel?: string;
};

export default function EmptyState({ title, body, href, linkLabel }: Props) {
  return (
    <div className="rounded-xl border border-dashed border-line px-6 py-16 text-center">
      {title && <h2 className="text-xl font-semibold">{title}</h2>}

      <p className="mt-2 mb-6 text-muted">{body}</p>

      {href && (
        <Link
          href={href}
          className="font-semibold text-accent underline underline-offset-8"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
