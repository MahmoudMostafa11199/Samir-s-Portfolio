'use client';

import { cn } from '@/libs/utils';
import { motion, MotionConfig } from 'framer-motion';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  from?: 'bottom' | 'left' | 'right';
  delay?: number;
  className?: string;
};

const offsets = {
  bottom: { x: 0, y: 100 },
  left: { x: -40, y: 0 },
  right: { x: 40, y: 0 },
};

export function Reveal({
  children,
  from = 'bottom',
  delay = 0,
  className = '',
}: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <div className={cn('overflow-x-clip', className)}>
        <motion.div
          className="h-full"
          initial={{ opacity: 0, ...offsets[from] }}
          whileInView={{ opacity: 1, y: 0, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay }}
        >
          {children}
        </motion.div>
      </div>
    </MotionConfig>
  );
}
