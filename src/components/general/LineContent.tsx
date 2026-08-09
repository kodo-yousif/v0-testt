import { cn } from '@/lib/utils';
import { TriangleIcon } from 'lucide-react';
import { ReactElement } from 'react';

export default function LineContent({
  children,
  after = true,
  before = true,
  position = 'top',
  className = '',
}: {
  children: ReactElement | ReactElement[] | string;
  position?: 'top';
  before?: boolean;
  after?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'line-content flex gap-4 [&_.after]:bg-transparent [&_.after]:bg-linear-to-r [&_.after]:from-white/80 [&_.after]:to-transparent sm:[&_.after]:bg-white/80 sm:[&_.after]:from-transparent sm:[&_.after]:to-transparent [&_.before]:hidden sm:[&_.before]:block',
        { 'items-start': position === 'top' },
        className
      )}
    >
      {before && (
        <div className="before relative h-px shrink-0 bg-white/80 sm:w-2">
          <TriangleIcon className="absolute top-0 -right-1 size-[10px] translate-y-[-4.5px] -rotate-90 fill-white/80 text-white/80" />
        </div>
      )}
      {children}
      {after && (
        <div className="after relative h-px flex-1 shrink-0 bg-white/80">
          <TriangleIcon className="absolute top-0 -left-1 size-[10px] translate-y-[-4.5px] rotate-90 fill-white/80 text-white/80" />
        </div>
      )}
    </div>
  );
}
