import { cn } from '@/lib/utils';

export default function CircleHoverBackground({
  className,
}: {
  className?: string;
}) {
  return (
    <div className="circle-glow-container absolute -top-px -left-px size-[calc(100%+2px)]">
      <div className="relative size-full">
        <div
          className={cn(
            'circle-glow-horizontal circle-hover-background-top absolute top-0 z-10 h-[1.5px] rounded-4xl',
            className
          )}
        />
        <div
          className={cn(
            'circle-glow-vertical circle-hover-background-right absolute right-0 z-10 w-[1.5px] rounded-4xl',
            className
          )}
        />
        <div
          className={cn(
            'circle-glow-horizontal circle-hover-background-bottom absolute bottom-0 z-10 h-[1.5px] rounded-4xl',
            className
          )}
        />
        <div
          className={cn(
            'circle-glow-vertical circle-hover-background-left absolute left-0 z-10 w-[1.5px] rounded-4xl',
            className
          )}
        />
      </div>
    </div>
  );
}
