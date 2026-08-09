import Image from 'next/image';
import { resolveAssetUrl } from '@/lib/asset-url';
import { cn } from '@/lib/utils';

export type SpecIconProps = {
  src: string;
  className?: string;
};

export default function SpecIcon({ src, className }: SpecIconProps) {
  return (
    <Image
      src={resolveAssetUrl(src) ?? src}
      alt=""
      aria-hidden
      width={24}
      height={24}
      className={cn('size-5.25 shrink-0 object-contain', className)}
    />
  );
}
