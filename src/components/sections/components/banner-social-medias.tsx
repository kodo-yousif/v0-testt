'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useSocialMedias } from '@/contexts/cms-data-context';
import CustomImage from '@/components/general/custom-image';

export default function BannerSocialMedias({
  className,
}: {
  className?: string;
}) {
  const socialMedias = useSocialMedias();

  return (
    <div
      className={cn(
        'mx-auto! flex w-full justify-end gap-2 xl:gap-3',
        className
      )}
    >
      {socialMedias?.['social-links'] &&
        socialMedias['social-links'].map((media, idx) => (
          <Link
            key={idx}
            target="_blank"
            href={media.url}
            rel="noopener noreferrer"
            title={`Toyota Central Asia on ${media.name}`}
            aria-label={`Toyota Central Asia on ${media.name}`}
            className="group relative flex size-[50px] items-center justify-center border border-white"
          >
            <CustomImage
              priority
              alt={media.name}
              src={media.image}
              fetchPriority="high"
              className="size-[60%] opacity-0 group-hover:opacity-100"
            />
            <CustomImage
              priority
              alt={media.name}
              fetchPriority="high"
              src={media.whiteImage}
              className="absolute size-[60%] group-hover:opacity-0"
            />
          </Link>
        ))}
    </div>
  );
}
