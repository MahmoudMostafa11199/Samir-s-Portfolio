'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { PAGE_LINKS } from '@/utils/constants';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import Logo from '../ui/Logo';
import ThemeButton from '../ui/ThemeButton';
import { cn } from '@/libs/utils';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';
import { Button } from '../ui/Button';

export default function Navbar() {
  const locale = useLocale();
  const links = PAGE_LINKS.filter(
    (pg) => pg.key !== 'contact' && (pg.key !== 'blog' || locale === 'ar'),
  );

  const t = useTranslations('Nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) => {
    if (href.includes('#')) return false;
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 h-19 transition-all duration-300 border-b',
          scrolled
            ? 'border-divider bg-page/90 backdrop-blur-md shadow-sm'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-full max-w-336 items-center justify-between px-5 md:px-12">
          <Link href="/" aria-label={t('home')} onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          {/* Desktop */}
          <nav
            aria-label={t('mainNavigation')}
            className="ms-auto me-6 hidden items-center gap-1 md:flex"
          >
            {links.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                className={cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150',
                  isActive(href)
                    ? 'bg-card text-ink'
                    : 'text-muted hover:bg-card hover:text-ink',
                )}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          {/* Right Control */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <div className="hidden md:block">
              <ThemeButton />
            </div>

            <Button
              variant="primary"
              size="sm"
              to="/contact"
              className="hidden md:inline-flex"
            >
              {t('contact')}
            </Button>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? t('closeMenu') : t('openMenu')}
              className="flex size-9.5 cursor-pointer items-center justify-center rounded-lg border border-line bg-card text-ink md:hidden"
            >
              {open ? (
                <XIcon size={20} aria-hidden="true" />
              ) : (
                <MenuIcon size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile */}
      <div
        className={cn(
          'fixed inset-0 z-30 transition-opacity duration-300 md:hidden',
          open
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
      >
        <div
          className="absolute inset-0 bg-black/30 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />

        <div
          className={cn(
            'absolute inset-y-0 inset-e-0 flex w-72 flex-col bg-page px-6 pt-24 pb-8 shadow-xl transition-transform duration-300',
            open
              ? 'translate-x-0'
              : 'ltr:translate-x-full rtl:-translate-x-full',
          )}
        >
          <nav
            aria-label={t('mainNavigation')}
            className="flex flex-1 flex-col gap-1"
          >
            {links.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isActive(href) ? 'page' : undefined}
                className={cn(
                  'rounded-lg px-4 py-3 text-base font-medium transition-colors',
                  isActive(href)
                    ? 'bg-card text-ink'
                    : 'text-muted hover:bg-card hover:text-ink',
                )}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-divider py-4">
            <span className="text-sm text-muted">{t('theme')}</span>
            <ThemeButton className="border border-line" />
          </div>

          <Button
            variant="primary"
            size="md"
            to="/contact"
            className="w-full"
            onClick={() => setOpen(false)}
          >
            {t('contact')}
          </Button>
        </div>
      </div>
    </>
  );
}
