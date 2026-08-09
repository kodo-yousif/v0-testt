import { CheckIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Features({ features }: { features: string[] }) {
  return (
    <div className="features grid grid-cols-2 gap-x-3 gap-y-4 text-white transition-opacity duration-500">
      {features.map((feature, idx) => (
        <div
          key={feature + idx}
          className="lg:gap3 flex items-start gap-2 text-[10px]! font-light *:text-[10px]! *:font-light! lg:text-[16px]! *:lg:text-[16px]! 2xl:gap-4 2xl:text-[20px]! *:2xl:text-[20px]!"
        >
          <CheckIcon
            className={cn(
              'size-6 shrink-0 text-white lg:size-[34px] 2xl:size-[46px]',
              {
                'text-primary': idx === 0 || idx === 3,
              }
            )}
          />

          <span dangerouslySetInnerHTML={{ __html: feature }} />
        </div>
      ))}
    </div>
  );
}
