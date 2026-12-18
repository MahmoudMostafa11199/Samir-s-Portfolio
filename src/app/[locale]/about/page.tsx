import EducationSection from '@/components/about/EducationSection';
import ExperienceSection from '@/components/about/ExperienceSection';
import IntroSection from '@/components/about/IntroSection';
import SkillSection from '@/components/about/SkillSection';
import ContactBand from '@/components/shared/ContactBand';
import { buildMetadata } from '@/utils/seo';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

//
export const revalidate = 21600;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  const tNav = await getTranslations({ locale, namespace: 'Nav' });

  return buildMetadata({
    locale,
    siteName: t('siteName'),
    title: tNav('about'),
    description: t('aboutDescription'),
    path: '/about',
  });
}

export default async function About({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      {/* Intro */}
      <IntroSection />

      {/* Experience */}
      <ExperienceSection />

      {/* Skills and Tools*/}
      <SkillSection />

      {/* Education and certifications */}
      <EducationSection />

      <ContactBand />
    </>
  );
}
