'use client';

import ToyotaButton from '@/components/general/toyota-button';
import { cn } from '@/lib/utils';

type Props = {
  label: string;
  options: { id: string; text: string }[];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
  overPhoto?: boolean;
};

export default function TestDriveOptions({
  label,
  options,
  activeId,
  onSelect,
  className,
  overPhoto,
}: Props) {
  if (!options.length) return null;

  return (
    <div className={className}>
      <div className="flex items-center gap-5">
        {overPhoto && <div className="h-px flex-1 bg-white/40" />}
        <div
          className={cn(
            'text-center font-light',
            overPhoto
              ? 'text-[16px] text-white 2xl:text-[18px]'
              : 'mx-auto text-[15px] text-[#172640]'
          )}
          dangerouslySetInnerHTML={{ __html: label }}
        />
        {overPhoto && <div className="h-px flex-1 bg-white/40" />}
      </div>

      <div
        className={cn(
          'mt-13 flex flex-col items-center gap-5',
          overPhoto &&
            'mt-9 flex-row flex-wrap justify-center gap-x-8 gap-y-4 2xl:mt-12 2xl:flex-nowrap'
        )}
      >
        {options.map(option => {
          const isActive = option.id === activeId;

          return (
            <ToyotaButton
              key={option.id}
              squeeze
              type="button"
              text={option.text}
              aria-pressed={isActive}
              onClick={() => onSelect(option.id)}
              variant={isActive ? 'primary' : 'outline'}
              className={cn({
                'border-black!': !overPhoto && !isActive,
                'border-white! text-white!': overPhoto && !isActive,
                // Three across at the design's width; they wrap on smaller desktops.
                '2xl:min-w-0! 2xl:flex-1': overPhoto,
              })}
            />
          );
        })}
      </div>
    </div>
  );
}
