import { FunctionComponent, useMemo, useRef } from 'react';
import { EmblaOptionsType } from 'embla-carousel';
import BannerCarousel from '@/components/general/banner-carousel';
import ModelSelectionSlide from './model-selection-slide';
import ActiveSlider from '@/components/progress-bar/active-slider';
import { CarModelsData } from '@/lib/cms/get-car-models';

interface ModelSelectionProps {
  models: CarModelsData['models'];
  id: string;
  activeIndex?: number;
  onChange?: (activeIndex: number) => void;
}

const OPTIONS: EmblaOptionsType = {
  loop: true,
  duration: 50,
  align: 'center',
};

const ModelSelection: FunctionComponent<ModelSelectionProps> = ({
  id,
  models,
  onChange,
  activeIndex,
}) => {
  const carouselId = id + '-model-selection';
  const lastEmblaIndexRef = useRef<number | null>(null);

  const items =
    models.length > 7
      ? models
      : [...models, ...models, ...models, ...models, ...models];

  const activeEmblaIndex = useMemo(() => {
    if (typeof activeIndex !== 'number') return undefined;
    if (!models.length) return undefined;

    if (models.length > 7) return activeIndex;

    const occurrences = [0, 1, 2, 3, 4].map(
      k => k * models.length + activeIndex
    );

    const last = lastEmblaIndexRef.current;
    if (typeof last === 'number') {
      return occurrences.reduce((best, candidate) =>
        Math.abs(candidate - last) < Math.abs(best - last) ? candidate : best
      );
    }

    // Prefer the middle repetition when we don't have prior scroll context.
    return models.length * 2 + activeIndex;
  }, [activeIndex, models.length]);

  const handleEmblaChange =
    typeof onChange === 'function' && models.length
      ? (emblaIndex: number) => {
          lastEmblaIndexRef.current = emblaIndex;
          onChange(emblaIndex % models.length);
        }
      : undefined;

  return (
    <div className="relative my-5 w-full overflow-x-hidden">
      <BannerCarousel
        opts={OPTIONS}
        items={items}
        id={carouselId}
        autoplay={false}
        onChange={handleEmblaChange}
        Render={ModelSelectionSlide}
        activeIndex={activeEmblaIndex}
        className="[&_div_div]:items-end"
      >
        <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-24 bg-linear-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-24 bg-linear-to-l from-white to-transparent" />
      </BannerCarousel>
      <ActiveSlider
        id={carouselId}
        nextButton={false}
        prevButton={false}
        max={models.length}
        className="mt-2! md:mt-4!"
      />
    </div>
  );
};

export default ModelSelection;
