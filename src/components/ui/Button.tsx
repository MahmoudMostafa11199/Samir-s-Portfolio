import { cn } from '@/libs/utils';
import { Link } from '@/i18n/navigation';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
}

const base =
  'flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50';

const variants = {
  primary: 'bg-accent text-on-accent hover:opacity-90',
  outline:
    'border border-line bg-card text-ink hover:border-accent hover:text-accent',
  text: 'text-accent',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-12 px-5 md:min-h-14 md:px-6 md:text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  to,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (to) {
    return (
      <Link
        href={to}
        className={classes}
        // // eslint-disable-next-line @typescript-eslint/no-explicit-any
        // {...(props as any)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
