'use client';

import { useDarkMode } from '@/hooks/ThemeProvider';
import { cn } from '@/libs/utils';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function ThemeButton({
  className = '',
}: {
  className?: string;
}) {
  const t = useTranslations('Theme');
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      aria-label={isDarkMode ? t('switchToLight') : t('switchToDark')}
      className={cn(
        'w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-150 cursor-pointer',
        className,
      )}
    >
      {isDarkMode ? (
        <SunIcon size={18} aria-hidden="true" />
      ) : (
        <MoonIcon size={18} aria-hidden="false" />
      )}
    </button>
  );
}
