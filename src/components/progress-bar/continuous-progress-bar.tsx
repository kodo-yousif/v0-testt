import { cn } from '@/lib/utils';
import { useRef } from 'react';

export type ContinuousProgressBarProps = {
  className?: string;
  activeIndex: number;
  numberOfItems: number;
};

export default function ContinuousProgressBar({
  className,
  activeIndex,
  numberOfItems,
}: ContinuousProgressBarProps) {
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
        'relative mx-auto size-full max-w-[85vw] bg-[#737272] shadow-lg md:max-w-600',
        className
      )}
    >
      <div
        style={{
          width: `${activeShadowWidth}%`,
        }}
        className={cn(
          'relative z-10 h-full bg-white transition-all delay-2000 duration-1000',
          {
            'delay-2000': !disableDelay.current,
            'delay-0': disableDelay.current,
          }
        )}
      />

      <div
        style={{
          width: `${activeShadowWidth}%`,
        }}
        className="absolute top-0 h-full bg-[#A81215] transition-all duration-1000"
      />
    </div>
  );
}
