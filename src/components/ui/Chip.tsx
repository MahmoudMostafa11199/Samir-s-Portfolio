import { cn } from '@/libs/utils';
import type { ReactNode } from 'react';

export function Chip({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'whitespace-nowrap rounded-full border border-line bg-card px-3.5 py-1.75 text-[13px] leading-4.5 text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
