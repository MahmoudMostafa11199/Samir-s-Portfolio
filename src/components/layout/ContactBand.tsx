import { getContactHrefs } from '@/utils/helpers';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '../ui/Reveal';

const channels = ['whatsapp', 'email', 'linkedin'] as const;

export default async function ContactBand() {
  const t = await getTranslations('ContactBand');
  const hrefs = await getContactHrefs();

  return (
    <section className="border-y border-divider bg-band px-5 py-16 text-center md:px-12 md:py-19.5">
      <Reveal>
        <h2 className="text-[30px] leading-9.5 font-semibold tracking-[-1.5px] md:text-4xl md:leading-11 rtl:tracking-normal">
          {t('title')}
        </h2>
        <p className="mt-3.5 mb-6 text-muted">{t('body')}</p>

        <div className="flex flex-wrap justify-center gap-5 font-semibold text-accent md:gap-8">
          {channels.map((key) => (
            <a
              key={key}
              href={hrefs[key]}
              {...(key !== 'email' && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
              className="underline-offset-8 hover:underline"
            >
              {t(key)}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
