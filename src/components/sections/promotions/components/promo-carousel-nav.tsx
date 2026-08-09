'use client';

import { useEffect, useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { CarouselApi } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

type Props = {
  api: CarouselApi | null;
  previousLabel: string;
  nextLabel: string;
  slideLabel: string;
};

const arrowClasses =
  'flex size-9 shrink-0 cursor-pointer items-center justify-center transition-colors disabled:cursor-default disabled:opacity-35 md:size-10';

export default function PromoCarouselNav({
  api,
  nextLabel,
  slideLabel,
  previousLabel,
}: Props) {
  const [snaps, setSnaps] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  // One dot per scroll snap, not per card: the desktop track shows four cards
  // at a time, so the last snaps stop short of the card count.
  useEffect(() => {
    if (!api) return;

    const sync = () => {
      setSnaps(api.scrollSnapList());
      setSelected(api.selectedScrollSnap());
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    sync();
    api.on('select', sync);
    api.on('reInit', sync);

    return () => {
      api.off('select', sync);
      api.off('reInit', sync);
    };
  }, [api]);

  if (snaps.length < 2) return null;

  return (
    <div className="mt-8 flex items-center justify-center gap-4 md:mt-12 md:gap-6">
      <button
        type="button"
        aria-label={previousLabel}
        disabled={!canScrollPrev}
        onClick={() => api?.scrollPrev()}
        className={cn(
          arrowClasses,
          'border border-black/15 bg-white text-black hover:border-black/40'
        )}
      >
        <ArrowLeftIcon className="size-4" strokeWidth={1.5} />
      </button>

      <div className="flex max-w-[60vw] flex-wrap items-center justify-center gap-1.5 md:gap-2">
        {snaps.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-current={index === selected}
            aria-label={`${slideLabel} ${index + 1}`}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              'size-1.5 cursor-pointer rounded-full transition-colors md:size-2',
              index === selected
                ? 'bg-primary'
                : 'bg-black/15 hover:bg-black/30'
            )}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label={nextLabel}
        disabled={!canScrollNext}
        onClick={() => api?.scrollNext()}
        className={cn(
          arrowClasses,
          'bg-primary text-white hover:brightness-110'
        )}
      >
        <ArrowRightIcon className="size-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}
