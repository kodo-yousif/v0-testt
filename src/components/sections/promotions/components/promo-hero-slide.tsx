'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import CustomImage from '@/components/general/custom-image';
import { CarouselItem } from '@/components/ui/carousel';
import { SM_BREAKPOINT } from '@/lib/configs';
import { FeaturedPromotion } from '@/types/promotion';

// Photo only — like hero-carousel, the copy does NOT travel with the slide.
// Title, description and the offer button live in the fixed overlay above the
// track (see `promo-hero-slideshow`): the image slides, the text cross-fades,
// the button never moves.
export default function PromoHeroSlide({
  data,
  index,
}: BannerCarouselRendererProps<FeaturedPromotion>) {
  const isFirst = index === 0;
  const { hero } = data;

  return (
    <CarouselItem className="relative size-full basis-auto">
      <CustomImage
        priority={isFirst}
        alt={hero.imageAlt}
        fetchPriority={isFirst ? 'high' : 'auto'}
        src={hero.image}
        breakPoint={SM_BREAKPOINT}
        mobileSrc={hero.mobileImage}
        className="relative! size-full object-cover object-center"
      />

      {/* Vignette — a flat tint across the whole frame that deepens toward the
          edges, so bright photos still read as a hero and the site chrome (nav,
          story bar, socials) stays legible. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.24)_0%,rgba(0,0,0,0.40)_60%,rgba(0,0,0,0.72)_100%)]" />
      {/* Soft scrim pooled under the headline block — the vignette alone leaves
          the centre too bright for white text on light slides. Both layers were
          lightened once; this is as far as they go. Measured worst-pixel
          contrast for the 17px description bottoms out at 4.7:1 on the Prado
          slide, and anything lighter drops it under the 4.5:1 AA floor. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_48%_at_50%_20%,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.26)_55%,transparent_100%)]" />
    </CarouselItem>
  );
}
