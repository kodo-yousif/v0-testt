import CustomImage, {
  CustomImageProps,
} from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import { useHoverId } from '@/store/use-hover-id';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef, CSSProperties } from 'react';
import { useIntersectionObserver } from '@uidotdev/usehooks';

const globalUsedImages: Record<string, Set<string>> = {};

type Props = {
  id: string;
  images: string[];
  interval?: number;
  className?: string;
  style?: CSSProperties;
  changeImages?: boolean;
  hoverEffect?: boolean;
  initialIndex?: number;
  hasTransition?: boolean;
  imageProps?: CustomImageProps;
  onClick?: (currentImage: string) => void;
};

export function TransitionedImages({
  id,
  style,
  images,
  className,
  hoverEffect,
  onClick,
  imageProps = {},
  initialIndex = 0,
  interval = 10000,
  changeImages = false,
  hasTransition = true,
}: Props) {
  const [current, setCurrent] = useState(
    images[(initialIndex ?? 0) % images.length]
  );

  const [ref, entry] = useIntersectionObserver({
    threshold: 0,
    root: null,
    rootMargin: '0px',
  });
  const { hoveredId, onMouseEnterHoverId, onMouseLeaveHoverId } = useHoverId();
  const localRef = useRef(current);

  const intervalRef = useRef<number | null>(null);

  useEffect(
    () => {
      if (hoveredId !== undefined || !entry?.isIntersecting) return;

      const pickNew = () => {
        if (!changeImages) return;
        if (
          !globalUsedImages[id] ||
          globalUsedImages[id].size === images.length
        )
          globalUsedImages[id] = new Set<string>();

        const imageSet = globalUsedImages[id];

        imageSet.delete(localRef.current);

        const pool = images.filter(img => !imageSet.has(img));
        if (!pool.length) return;

        const next = pool[Math.floor(Math.random() * pool.length)];

        imageSet.add(next);
        localRef.current = next;
        setCurrent(next);
      };

      // STOP if this image is hovered
      if (hoveredId === current) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        return;
      }

      // START interval if not running
      if (!intervalRef.current) {
        intervalRef.current = window.setInterval(pickNew, interval);
      }

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        globalUsedImages[id]?.delete(localRef.current);
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [hoveredId, current, id, images, interval, entry]
  );

  return (
    <div
      ref={ref}
      style={style}
      onClick={() => onClick?.(current)}
      className={cn('overflow-hidden', onClick && 'cursor-pointer', className)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          {...(hasTransition
            ? {
                exit: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 2, ease: 'easeInOut' },
              }
            : {})}
          onMouseLeave={onMouseLeaveHoverId}
          onMouseEnter={onMouseEnterHoverId(current)}
          className="relative size-full overflow-hidden"
        >
          {hoverEffect && (
            <div
              className={cn(
                'absolute top-0 left-0 z-10 size-full bg-transparent transition duration-500',
                {
                  'bg-black/40':
                    hoveredId !== undefined && current !== hoveredId,
                }
              )}
            />
          )}
          <CustomImage
            alt="image gallery"
            className="size-full"
            src={current}
            {...imageProps}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
