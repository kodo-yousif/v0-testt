'use client';

import {
  getImage,
  getImageByName,
  getMobileImage,
  getMobileImageByName,
} from '@/lib/cms/general';
import { useEnv } from '@/contexts/env-context';
import { resolveAssetUrl } from '@/lib/asset-url';
import { StaticSectionProps } from '@/lib/cms/types';
import { CMS_SAS, MD_BREAKPOINT, PLACEHOLDER_SRC } from '@/lib/configs';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { RefObject } from 'react';

const withCMS = (
  src?: string,
  StaticIImage?: boolean,
  cachedStorageBaseUrl?: string
) => {
  const normalized = (
    src
      ? StaticIImage
        ? `${cachedStorageBaseUrl}/tca-website${src}${CMS_SAS}`
        : (resolveAssetUrl(src) ?? src)
      : PLACEHOLDER_SRC
  ).replaceAll(' ', '%20');

  const avif = toAvif(normalized);

  return { src: normalized, avif };
};

const toAvif = (src?: string) => {
  return src;
  // if (!src) return undefined;
  // if (/\.avif(\?.*)?$/i.test(src)) return src;
  // return undefined;
};

export type CustomImageProps = Omit<
  React.HTMLAttributes<HTMLPictureElement>,
  'src'
> & {
  alt?: string;
  debug?: boolean;
  useMap?: string;
  fieldName?: string;
  priority?: boolean;
  mobileSrc?: string;
  desktopSrc?: string;
  breakPoint?: number;
  StaticIImage?: boolean;
  imageClassName?: string;
  isCustomFieldName?: boolean;
  src?: string | StaticSectionProps;
  ref?: RefObject<HTMLPictureElement | null>;
  sizes?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  /** CSS aspect-ratio (e.g. "6188/4180"), typically sourced from content JSON. */
  aspectRatio?: string;
};

export default function CustomImage({
  src,
  ref,
  alt,
  debug,
  useMap,
  priority,
  className,
  mobileSrc,
  desktopSrc,
  StaticIImage,
  isCustomFieldName,
  fieldName = 'Icon',
  breakPoint = MD_BREAKPOINT,
  sizes,
  fetchPriority,
  aspectRatio,
  style,
  ...props
}: CustomImageProps) {
  const { storageBaseUrl, cachedStorageBaseUrl } = useEnv();

  if (typeof src === 'object') {
    if (isCustomFieldName)
      [src, mobileSrc] = [
        getImageByName(src, fieldName),
        getMobileImageByName(src, fieldName),
      ];
    else [src, mobileSrc] = [getImage(src), getMobileImage(src)];
  }

  if (storageBaseUrl && cachedStorageBaseUrl) {
    src = (src as string)?.replaceAll(storageBaseUrl, cachedStorageBaseUrl);
    mobileSrc = (mobileSrc as string)?.replaceAll(
      storageBaseUrl,
      cachedStorageBaseUrl
    );
  }

  const { src: desktop, avif: desktopAvif } = withCMS(
    src as string,
    StaticIImage,
    cachedStorageBaseUrl
  );
  const { src: mobile, avif: mobileAvif } = withCMS(
    mobileSrc,
    StaticIImage,
    cachedStorageBaseUrl
  );

  if (debug)
    console.log({
      src,
      mobileSrc,
      mobile,
      mobileAvif,
      desktopSrc,
      desktop,
      desktopAvif,
    });

  return (
    <picture
      ref={ref}
      className={cn('flex size-full overflow-hidden', className)}
      style={aspectRatio ? { aspectRatio, ...style } : style}
      {...props}
    >
      {desktopAvif && (
        <source
          type="image/avif"
          srcSet={desktopAvif}
          {...(mobile ? { media: `(min-width: ${breakPoint}px)` } : {})}
        />
      )}
      <source
        srcSet={desktop}
        {...(mobile ? { media: `(min-width: ${breakPoint}px)` } : {})}
      />

      {(mobileAvif || desktopAvif) && (
        <source
          type="image/avif"
          media={`(max-width: ${breakPoint}px)`}
          srcSet={mobileSrc ? mobileAvif || desktopAvif : desktopAvif}
        />
      )}
      <source
        srcSet={mobileSrc ? mobile : desktop}
        media={`(max-width: ${breakPoint}px)`}
      />

      <Image
        width={0}
        height={0}
        useMap={useMap}
        alt={alt || ''}
        src={desktop}
        priority={priority}
        sizes={sizes || '100vw'}
        fetchPriority={fetchPriority}
        className="size-full object-cover object-center transition-none duration-0"
      />
    </picture>
  );
}
