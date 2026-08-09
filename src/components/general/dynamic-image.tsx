'use client';
import { useIsMobile } from '@/hooks/use-mobile';
import { MD_BREAKPOINT } from '../../lib/configs';
import { resolveAssetUrl } from '@/lib/asset-url';
import Image from 'next/image';

export type DynamicImageProps = {
  alt: string;
  src: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  mobileSrc?: string;
  breakpoint?: number;
  mobileWidth?: number;
  mobileHeight?: number;
};
export default function DynamicImage({
  alt,
  src,
  sizes,
  width,
  height,
  className,
  mobileSrc,
  mobileWidth,
  mobileHeight,
  breakpoint = MD_BREAKPOINT,
}: DynamicImageProps) {
  const isMobile = useIsMobile(breakpoint);

  return (
    <Image
      alt={alt}
      sizes={sizes}
      className={className}
      src={
        resolveAssetUrl(isMobile && mobileSrc ? mobileSrc || src : src) ?? src
      }
      width={isMobile && mobileSrc ? mobileWidth || width : width}
      height={isMobile && mobileSrc ? mobileHeight || height : height}
    />
  );
}
