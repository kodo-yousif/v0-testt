'use client';

import CustomImage from '@/components/general/custom-image';
import { useSocialMedias } from '@/contexts/cms-data-context';
import { cn } from '@/lib/utils';
import Link from 'next/link';

/** Social links as filled black discs with the white glyph inside (CMS-driven). */
export default function SocialCircleLinks({
  className,
}: {
  className?: string;
}) {
  const socialMedias = useSocialMedias();
  const links = socialMedias['social-links'];

  if (!links.length) return null;

  return (
    <ul
      className={cn(
        'ms-0 flex list-none flex-wrap items-center justify-between gap-y-3',
        className
      )}
    >
      {links.map(media => (
        <li key={media.name}>
          <Link
            target="_blank"
            href={media.url}
            rel="noopener noreferrer"
            title={`Toyota on ${media.name}`}
            aria-label={`Toyota on ${media.name}`}
            className="flex size-[46px] items-center justify-center rounded-full bg-black transition-opacity duration-300 hover:opacity-80 md:size-[50px]"
          >
            <CustomImage
              alt={media.name}
              src={media.whiteImage}
              className="size-[52%]"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
