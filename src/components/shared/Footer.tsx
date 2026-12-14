import { getContactHrefs } from '@/utils/helpers';
import { getTranslations } from 'next-intl/server';
import Logo from '../ui/Logo';

const channels = ['linkedin', 'whatsapp', 'email'] as const;

export default async function Footer() {
  const t = await getTranslations('Footer');

  const hrefs = await getContactHrefs();

  return (
    <footer className="border-t border-divider bg-page">
      <div className="mx-auto grid max-w-336 grid-cols-1 gap-5.5 px-5 py-8.5 text-[13px] text-muted md:min-h-28 md:grid-cols-3 md:items-center md:px-12 md:py-0">
        <div className="flex items-center gap-1">
          <span className="origin-left scale-[.8] rtl:origin-right">
            <Logo />
          </span>
          <span>{t('line')}</span>
        </div>

        <span className="md:text-center">{t('copyright')}</span>

        <div className="flex gap-5.5 md:justify-end">
          {channels.map((key) => (
            <a
              key={key}
              href={hrefs[key]}
              {...(key !== 'email' && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
              className="transition-colors duration-200 hover:text-accent"
            >
              {t(key)}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
