import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Sans_Arabic,
} from 'next/font/google';
import { notFound } from 'next/navigation';
import React from 'react';
import '@/app/globals.css';
import Navbar from '@/components/shared/Navbar';
import { ThemeProvider } from '@/hooks/ThemeProvider';
import ScrollToTop from '@/components/shared/ScrollToTop';
import Footer from '@/components/shared/Footer';
import { siteUrl } from '@/utils/constants';
import WhatsappButton from '@/components/shared/WhatsappButton';

// Font for arabic
const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-ibm-plex-arabic',
});

// Font for english
const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-sans',
  display: 'swap',
});

// Font for numbers
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

// export const metadata: Metadata = {
//   title: {
//     default: 'Samir Mostafa | SEO Specialist, Global & International SEO',
//     template: '%s | Samir Mostafa',
//   },
//   description:
//     'SEO specialist with 6+ years of experience in global and international SEO. Technical SEO, content strategy and link building that grow organic traffic.',
//   authors: [{ name: 'Samir Mostafa' }],
//   creator: 'Mahmoud Mostafa',
// };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  return {
    metadataBase: new URL(siteUrl),
    icons: { icon: '/icon' },
    title: {
      default: `${t('siteName')} | ${t('homeTitle')}`,
      template: `%s | ${t('siteName')}`,
    },
    description: t('homeDescription'),
    authors: [{ name: t('siteName') }],
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('isDarkMode');
    var dark = stored !== null
      ? stored === 'true'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      suppressHydrationWarning
      className={`${ibmPlexSansArabic.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />

              <main className="flex-1">{children}</main>

              <Footer />
            </div>

            <ScrollToTop />
            <WhatsappButton />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
