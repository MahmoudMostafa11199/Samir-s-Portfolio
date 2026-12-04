'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { PAGE_LINKS } from '@/utils/constants';
import LanguageSwitcher from './LanguageSwitcher';
import Logo from '../ui/Logo';
import ThemeButton from '../ui/ThemeButton';
import { cn } from '@/libs/utils';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';

export default function Navbar() {
  const t = useTranslations('Nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href.includes('#')) return false;
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-30 h-19 border-b border-divider bg-page/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-336 items-center justify-between px-5 md:px-12">
        <Link href="/" aria-label={t('home')} onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav
          aria-label={t('mainNavigation')}
          className={cn(
            'absolute inset-x-0 top-19 flex-col border-b border-line bg-page px-5 py-6',
            'md:static md:ms-auto md:me-12 md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0',
            open ? 'flex' : 'hidden',
          )}
        >
          {PAGE_LINKS.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? 'page' : undefined}
              className={cn(
                'border-b border-divider py-3.5 text-base text-muted transition-colors duration-200 hover:text-ink md:border-0 md:py-0 md:text-sm',
                isActive(href) && 'text-ink',
              )}
            >
              {t(key)}
            </Link>
          ))}

          <div className="mt-5 flex gap-2 md:hidden">
            <LanguageSwitcher />
            <ThemeButton />
          </div>
        </nav>

        <div className="hidden gap-2 md:flex">
          <LanguageSwitcher />
          <ThemeButton />
        </div>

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
    </header>
  );
}
