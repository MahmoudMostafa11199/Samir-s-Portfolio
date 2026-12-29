'use client';

import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { useLocale } from 'next-intl';
import QuoteCard from '../ui/QuoteCard';
import { Testimonials } from '@/types/testimonials';
import { Reveal } from '../ui/Reveal';

export default function TestimonialsSlider({
  items,
}: {
  items: Testimonials[];
}) {
  const locale = useLocale();
  const [selected, setSelected] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    loop: items.length > 2,
    direction: locale === 'ar' ? 'rtl' : 'ltr',
  });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi]);

  return (
    <div className="mt-10">
      <Reveal>
        <div
          ref={emblaRef}
          className="cursor-grab overflow-hidden active:cursor-grabbing"
        >
          <div className="flex touch-pan-y">
            {items.map((item, i) => (
              <div
                key={item.id}
                onClick={() => i !== selected && emblaApi?.scrollTo(i)}
                className="min-w-0 flex-[0_0_88%] px-2 md:flex-[0_0_60%] md:px-3 lg:flex-[0_0_50%]"
              >
                <div
                  className={`h-full transition duration-300 ${
                    i === selected
                      ? 'scale-100 opacity-100'
                      : 'scale-95 opacity-40'
                  }`}
                >
                  <QuoteCard item={item} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-4 flex justify-center gap-1" role="tablist">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === selected}
              aria-label={`${i + 1} / ${items.length}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className="flex h-6 min-w-6 items-center justify-center"
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === selected ? 'w-6 bg-accent' : 'w-2 bg-line'
                }`}
              />
            </button>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
