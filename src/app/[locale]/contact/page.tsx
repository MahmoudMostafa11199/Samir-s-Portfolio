import { contactLinks } from '@/utils/constants';
import { buildMetadata } from '@/utils/seo';
import {
  ArrowRightIcon,
  BriefcaseBusinessIcon,
  ClockIcon,
  LinkIcon,
  LucideIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
} from 'lucide-react';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

type Props = { params: Promise<{ locale: string }> };

const methods: {
  key: 'whatsapp' | 'email' | 'linkedin' | 'other';
  icon: LucideIcon;
  value: string;
  href: string;
  external: boolean;
}[] = [
  {
    key: 'whatsapp',
    icon: MessageCircleIcon,
    value: '+20 10 95909790',
    href: contactLinks.whatsapp,
    external: true,
  },
  {
    key: 'email',
    icon: MailIcon,
    value: 'samirelshahat80@gmail.com',
    href: contactLinks.email,
    external: false,
  },
  {
    key: 'linkedin',
    icon: BriefcaseBusinessIcon,
    value: 'Samir Mustafa',
    href: contactLinks.linkedin,
    external: true,
  },
  {
    key: 'other',
    icon: LinkIcon,
    value: '[account link]',
    href: '#',
    external: true,
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  const tNav = await getTranslations({ locale, namespace: 'Nav' });

  return buildMetadata({
    locale,
    siteName: t('siteName'),
    title: tNav('contact'),
    description: t('contactDescription'),
    path: '/contact',
  });
}

export default async function Contact({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('ContactPage');

  return (
    <>
      <section className="container py-18 md:py-26">
        <div className="mb-14 max-w-180">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 className="text-[38px] leading-11.25 font-semibold tracking-[-1.5px] md:text-5xl md:leading-13.5 rtl:tracking-normal">
            {t('title')}
          </h1>
          <p className="mt-4.5 text-lg text-muted">{t('welcome')}</p>
        </div>

        <div className="max-w-205 border-t border-line">
          {methods.map(({ key, icon: Icon, value, href, external }) => (
            <article
              key={key}
              className="grid grid-cols-[46px_1fr] items-center gap-4.5 border-b border-line py-6 md:grid-cols-[48px_1fr_auto]"
            >
              <span className="flex size-10.5 items-center justify-center rounded-lg border border-line text-accent">
                <Icon size={20} aria-hidden="true" />
              </span>

              <div className="flex flex-col gap-1.25">
                <span className="text-xs tracking-[.08em] text-muted uppercase rtl:tracking-normal">
                  {t(key)}
                </span>
                <strong dir="ltr" className="text-start text-base">
                  {value}
                </strong>
              </div>

              <a
                href={href}
                {...(external && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                })}
                aria-label={`${t('connect')}: ${t(key)}`}
                className="col-start-2 inline-flex items-center gap-2 font-semibold text-accent transition-all duration-200 hover:gap-3 md:col-start-auto"
              >
                {t('connect')}
                <ArrowRightIcon
                  size={17}
                  className="rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 text-[13px] text-muted md:flex-row md:gap-7">
          <span className="flex items-center gap-2">
            <MapPinIcon size={17} className="text-accent" aria-hidden="true" />
            {t('basedIn')}
          </span>
          <span className="flex items-center gap-2">
            <ClockIcon size={17} className="text-accent" aria-hidden="true" />
            {t('replies')}
          </span>
        </div>
      </section>
    </>
  );
}
