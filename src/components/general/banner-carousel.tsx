'use client';

import {
  Carousel,
  CarouselApi,
  CarouselContent,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import {
  publishCarouselApi,
  unpublishCarouselApi,
} from '@/lib/carousel-registry';
import { useIntersectionObserver } from '@uidotdev/usehooks';
import { EmblaCarouselType, EmblaOptionsType } from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import {
  Dispatch,
  ReactElement,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

export type BannerCarouselRendererProps<T> = {
  data: T;
  id?: string;
  index: number;
  isActive: boolean;
  activeIndex: number;
  isInitialSlide: boolean;
};

export type BannerCarouselRenderer<T> = (
  props: BannerCarouselRendererProps<T>
) => ReactElement;

type BannerCarouselProps<T> = {
  items: T[];
  id?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children?: any;
  fade?: boolean;
  delay?: number;
  autoplay?: boolean;
  className?: string;
  activeIndex?: number;
  stopOnFocusIn?: boolean;
  opts?: EmblaOptionsType;
  stopOnNotShowed?: boolean;
  stopOnInteraction?: boolean;
  stopOnMouseEnter?: boolean;
  onChange?: (activeIndex: number) => void;
  Render: BannerCarouselRenderer<T>;
  externalSetApi?: Dispatch<
    SetStateAction<EmblaCarouselType | null | undefined>
  >;
};

export default function BannerCarousel<T>({
  id,
  items,
  fade,
  Render,
  onChange,
  children,
  opts = {},
  className,
  delay = 7000,
  externalSetApi,
  autoplay = true,
  stopOnFocusIn = true,
  stopOnNotShowed = false,
  stopOnInteraction = true,
  stopOnMouseEnter = false,
  activeIndex: controlledActiveIndex,
}: BannerCarouselProps<T>) {
  const [ref, entry] = useIntersectionObserver({
    threshold: 0,
    root: null,
    rootMargin: '0px',
  });

  const autoPlayRef = useRef(
    Autoplay({
      delay,
      stopOnFocusIn,
      stopOnInteraction,
      stopOnMouseEnter,
      playOnInit: entry?.isIntersecting,
    })
  );

  const fadeRef = useRef(Fade());

  const plugin = useRef([
    ...(autoplay ? [autoPlayRef.current] : []),
    ...(fade ? [fadeRef.current] : []),
  ]);

  const [api, setApi] = useState<CarouselApi | null>(null);
  const [internalActiveIndex, setInternalActiveIndex] = useState(0);
  const [isInitialSlide, setIsInitialSlide] = useState(true);

  const resolvedActiveIndexRaw =
    typeof controlledActiveIndex === 'number'
      ? controlledActiveIndex
      : internalActiveIndex;

  const resolvedActiveIndex = Math.min(
    Math.max(resolvedActiveIndexRaw, 0),
    Math.max(0, items.length - 1)
  );

  const setAllApis = useCallback(
    (newApi: CarouselApi) => {
      setApi(newApi);
      if (externalSetApi) externalSetApi(newApi);
    },
    [externalSetApi]
  );

  useEffect(() => {
    if (!api) return;

    if (id) publishCarouselApi(id, api);

    const syncIndex = () => {
      const nextIndex = api.selectedScrollSnap();
      setInternalActiveIndex(nextIndex);
      setIsInitialSlide(is => nextIndex === 0 && is);
      return nextIndex;
    };

    const handleSelect = () => {
      const nextIndex = syncIndex();
      onChange?.(nextIndex);
    };

    api.on('select', handleSelect);
    syncIndex();

    return () => {
      api.off('select', handleSelect);
      if (id) unpublishCarouselApi(id);
    };
  }, [api, id, onChange]);

  useEffect(() => {
    if (!api) return;
    if (typeof controlledActiveIndex !== 'number') return;

    const maxIndex = Math.max(0, items.length - 1);
    const nextIndex = Math.min(Math.max(controlledActiveIndex, 0), maxIndex);

    if (api.selectedScrollSnap() !== nextIndex) {
      api.scrollTo(nextIndex);
    }
  }, [api, controlledActiveIndex, items.length]);

  useEffect(() => {
    if (!api) return;
    const autoplayPlugin = api.plugins()?.autoplay;
    if (!autoplayPlugin) return;
    try {
      if (stopOnNotShowed) {
        if (entry?.isIntersecting) autoplayPlugin.play();
        else autoplayPlugin.stop();
      } else autoplayPlugin.play();
    } catch (error) {
      console.error(error);
    }
  }, [api, autoplay, entry, stopOnNotShowed]);

  return (
    <Carousel
      ref={ref}
      opts={opts}
      setApi={setAllApis}
      plugins={plugin.current}
      className={cn('relative h-full w-full overflow-hidden', className)}
    >
      <CarouselContent className="size-full">
        {items.map((d, idx) => (
          <Render
            id={id}
            data={d}
            key={idx}
            index={idx}
            isInitialSlide={isInitialSlide}
            activeIndex={resolvedActiveIndex}
            isActive={idx === resolvedActiveIndex}
          />
        ))}
      </CarouselContent>
      {children}
    </Carousel>
  );
}
