import { cn } from '@/lib/utils';
import CustomImage from './custom-image';
import { ReactNode } from 'react';

type Props = { className?: string; children?: ReactNode };

export default function ModalFormHeader({ children, className }: Props) {
  return (
    <div>
      <div className={cn('relative shrink-0 overflow-hidden', className)}>
        <div className="absolute top-0 right-0 h-2 w-1/2 bg-primary" />
        <div className="absolute top-0 left-0 -z-1 flex size-full! items-center justify-center bg-black">
          <CustomImage
            priority
            StaticIImage
            src="/general-use/modal-alert-bg.avif"
            className="h-auto min-h-full w-auto min-w-full *:h-auto *:w-auto *:object-cover"
          />
        </div>
        {children}
      </div>
    </div>
  );
}
