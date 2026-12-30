'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!el || !match || !inView || reduced) return;

    const [, prefix, raw, suffix] = match;
    const target = Number(raw.replace(/,/g, ''));
    const decimals = raw.split('.')[1]?.length ?? 0;

    const controls = animate(0, target, {
      duration: 0.5,
      ease: 'easeOut',
      onUpdate: (n) => {
        const number = n.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
          useGrouping: raw.includes(','),
        });
        el.textContent = `${prefix}${number}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [value, inView, reduced]);

  return <span ref={ref}>{value}</span>;
}
