import { getTranslations } from 'next-intl/server';
import AboutSection from '@/components/home/AboutSection';
import CaseStudiesSection from '@/components/home/CaseStudiesSection';
import ExperienceSection from '@/components/home/ExperienceSection';
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import Stats from '@/components/home/StatsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ToolsSection from '@/components/home/ToolsSection';
import ContactBand from '@/components/shared/ContactBand';
import { buildMetadata } from '@/utils/seo';
import { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildPersonSchema } from '@/utils/schema';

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

  return (
    <>
      <JsonLd data={buildPersonSchema(locale as 'en' | 'ar')} />

      <HeroSection />

      <Stats />

      <AboutSection />

      <ServicesSection />

      <CaseStudiesSection />

      <ExperienceSection />

      <ToolsSection />

      <TestimonialsSection />

      <ContactBand />
    </>
  );
}
