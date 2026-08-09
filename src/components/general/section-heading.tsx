import { cn } from '@/lib/utils';
import { TriangleIcon } from 'lucide-react';
import { ReactElement } from 'react';

type SectionHeadingProps = {
  title?: string;
  noPadding?: boolean;
  centered?: boolean;
  classNames?: string;
  description?: string;
  descriptionElement?: ReactElement | null;
};

export default function SectionHeading({
  title,
  centered,
  classNames = '',
  description = '',
  noPadding = false,
  descriptionElement = null,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-4 md:mb-6',
        { 'standard-padding': !noPadding },
        classNames
      )}
    >
      <div className="flex items-start gap-2 md:gap-4">
        {centered && (
          <div className="flex h-[39px] grow items-center gap-2 md:h-15 md:gap-4">
            <div className="relative h-0.5! w-full rounded bg-linear-to-l from-black/15 to-transparent">
              <TriangleIcon className="absolute top-px -right-1 hidden size-[10px] -translate-y-1/2 -rotate-90 fill-[#d9d9d9] text-[#d9d9d9] md:block" />
            </div>
          </div>
        )}
        <div className="title-wrapper max-w-[95%] md:w-auto">
          <h2
            dangerouslySetInnerHTML={{ __html: title || '' }}
            className="title max-w-[80vw] text-[26px] leading-[150%] font-light! uppercase md:w-full md:text-[40px]!"
          />
        </div>
        <div className="flex h-[39px] grow items-center gap-2 md:h-15 md:gap-4">
          <div className="relative h-0.5! w-full rounded bg-linear-to-r from-black/15 to-transparent">
            <TriangleIcon className="absolute top-px -left-1 hidden size-[10px] -translate-y-1/2 rotate-90 fill-[#d9d9d9] text-[#d9d9d9] md:block" />
          </div>
        </div>
      </div>

      {descriptionElement}
      {description && (
        <div
          className="paragraph mt-7 text-justify"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      )}
    </div>
  );
}
