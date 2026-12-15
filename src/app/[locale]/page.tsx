import AboutSection from '@/components/home/AboutSection';
import CaseStudiesSection from '@/components/home/CaseStudiesSection';
import ExperienceSection from '@/components/home/ExperienceSection';
import FaqSection from '@/components/home/FaqSection';
import HeroSection from '@/components/home/HeroSection';
import ProcessSection from '@/components/home/ProcessSection';
import ServicesSection from '@/components/home/ServicesSection';
import Stats from '@/components/home/StatsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ToolsSection from '@/components/home/ToolsSection';
import JsonLd from '@/components/seo/JsonLd';
import ContactBand from '@/components/shared/ContactBand';
import { getSiteSettings } from '@/libs/apiSetting';
import { localizeSiteSettings } from '@/utils/helpers';
import { buildPersonSchema } from '@/utils/schema';
import { buildMetadata } from '@/utils/seo';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  return buildMetadata({
    locale,
    siteName: t('siteName'),
    title: t('homeTitle'),
    description: t('homeDescription'),
    isHome: true,
  });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const data = await getSiteSettings();

  const siteSettings = data
    ? localizeSiteSettings(data, locale as 'ar' | 'en')
    : null;

  return (
    <>
      <JsonLd data={buildPersonSchema(locale as 'en' | 'ar', siteSettings)} />

      <HeroSection data={siteSettings} />

      <Stats data={siteSettings} />

      <AboutSection data={siteSettings} />

      <ServicesSection />

      <ProcessSection />

      <CaseStudiesSection />

      <ExperienceSection />

      <ToolsSection />

      <FaqSection />

      <TestimonialsSection />

      <ContactBand />
    </>
  );
}
