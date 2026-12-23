import { Link } from '@/i18n/navigation';
import { ArrowRightIcon } from 'lucide-react';

type Props = {
  href: string;
  title: string;
  eyebrow: string;
};

export default async function NextLink({ title, href, eyebrow }: Props) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-xl border border-line bg-card p-7.5 transition-colors duration-200 hover:border-accent"
    >
      <div>
        <p className="eyebrow text-xs! md:text-sm!">{eyebrow}</p>
        <h3 className="md:text-2xl font-semibold">{title}</h3>
      </div>
      <ArrowRightIcon
        size={28}
        className="text-accent rtl:-scale-x-100"
        aria-hidden="true"
      />
    </Link>
  );
}
