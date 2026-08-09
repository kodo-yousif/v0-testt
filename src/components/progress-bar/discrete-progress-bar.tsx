import { cn } from '@/lib/utils';
import { useRef } from 'react';

export type DiscreteProgressBarProps = {
  className?: string;
  activeIndex: number;
  numberOfItems: number;
};

export default function DiscreteProgressBar({
  className,
  activeIndex,
  numberOfItems,
}: DiscreteProgressBarProps) {
  const disableDelay = useRef<boolean>(false);
  const currentActiveBarWidth = useRef<number>(null);

  const widthPercentageUnit = 100 / numberOfItems;

  const activeShadowWidth = (activeIndex + 1) * widthPercentageUnit + 0.2;

  if (currentActiveBarWidth.current === null)
    currentActiveBarWidth.current = activeShadowWidth;

  const changed =
    Math.abs(activeShadowWidth - currentActiveBarWidth.current) > 0.03;

  if (changed) {
    disableDelay.current = activeShadowWidth < currentActiveBarWidth.current;
    currentActiveBarWidth.current = activeShadowWidth + 0.02;
  }

  return (
    <div
      className={cn(
        'relative flex size-full justify-center gap-1 shadow-lg md:gap-2',
        className
      )}
    >
      {Array(numberOfItems)
        .fill(null)
        .map((_, idx) => (
          <div
            key={idx}
            className={cn('relative h-full flex-1 rounded-full bg-[#737272]')}
          >
            <div
              className={cn(
                'relative z-10 h-full w-0 bg-white transition-all delay-2000 duration-1000',
                {
                  'w-full': activeIndex >= idx,
                  'delay-2000': !disableDelay.current,
                  'delay-0': disableDelay.current,
                }
              )}
            />

            <div
              className={cn(
                'absolute top-0 h-full w-0 bg-[#A81215] transition-all duration-1000',
                {
                  'w-full': activeIndex >= idx,
                }
              )}
            />
          </div>
        ))}
    </div>
  );
}
