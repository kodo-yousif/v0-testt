import { cn } from '@/lib/utils';
import { Triangle } from 'lucide-react';

export default function CenteredHeading({
  className,
  children,
}: {
  className?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children: any;
}) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <div className="relative h-0.5 flex-1 bg-[#a3a3a3] text-[#a3a3a3]">
        <Triangle
          size={16}
          className="absolute right-0 translate-x-0.5 -translate-y-[calc(50%-1px)] -rotate-90 fill-[#a3a3a3]"
        />
      </div>
      <div className="flex shrink-0 items-center justify-center">
        {children}
      </div>
      <div className="relative h-0.5 flex-1 bg-[#a3a3a3] text-[#a3a3a3]">
        <Triangle
          size={16}
          className="absolute left-0 -translate-x-0.5 -translate-y-[calc(50%-1px)] rotate-90 fill-[#a3a3a3]"
        />
      </div>
    </div>
  );
}
