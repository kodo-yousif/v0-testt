import BannerSocialMedias from '@/components/sections/components/banner-social-medias';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

type Props = {
  id?: string;
  className?: string;
  children?: ReactNode;
  socialMedia?: boolean;
};

export default function BannerWrapper({
  id,
  children,
  className,
  socialMedia,
}: Props) {
  return (
    <section
      id={id}
      className={cn(
        'relative aspect-[0.46/1] w-full overflow-hidden sm:aspect-video sm:max-h-[calc(100vh-50px)]',
        className
      )}
    >
      {children}

      {socialMedia && (
        <BannerSocialMedias className="standard-padding desktop-social-media-container absolute bottom-5 left-1/2 z-10 container hidden -translate-x-[calc(50%+16px)] lg:flex" />
      )}
    </section>
  );
}
