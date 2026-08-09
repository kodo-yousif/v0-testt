import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { LG_BREAKPOINT } from '@/lib/configs';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';
import MosaicCard from './components/mosaic-card';
import MosaicCardsCarousel from './components/mosaic-cards-carousel';

export type MosaicCardItem = {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  /** Red label under the copy — the design only carries one, on the featured tile. */
  badge?: string;
};

export type MosaicCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  /** The tall tile holding column one across the first two rows. */
  featured: MosaicCardItem;
  /** The five short tiles: four fill columns 2-3, the fifth sits under the featured one. */
  items: MosaicCardItem[];
  /** Caption-less photo closing the last row across columns 2-3. */
  wideImage: { image: string; mobileImage: string; imageAlt: string };
};

const TILE_SHADOW =
  'shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] lg:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]';

/**
 * Service mosaic: a tall featured tile beside a bento of short tiles, closed by
 * a caption-less photo. Below lg the featured tile and that photo stay pinned
 * at the top and the remaining tiles become a one-card-per-snap carousel.
 */
export default function MosaicCards({
  id,
  title,
  description,
  featured,
  items,
  wideImage,
}: MosaicCardsProps) {
  // The aspect sits on the grid item itself: it sizes the row, then `stretch`
  // takes over so the photo ends flush with the taller card beside it.
  const wide = (className: string) => (
    <div
      className={cn(
        'aspect-1173/615 overflow-hidden bg-white lg:aspect-3024/1053',
        TILE_SHADOW,
        className
      )}
    >
      {/* The layout flips at lg, so the crop has to swap there too — not at
          CustomImage's md default. */}
      <CustomImage
        src={wideImage.image}
        mobileSrc={wideImage.mobileImage}
        breakPoint={LG_BREAKPOINT}
        alt={wideImage.imageAlt}
      />
    </div>
  );

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />

      {/* Mobile / tablet: two pinned tiles, then the rest as a swipeable strip. */}
      <div className="mt-8 lg:hidden">
        <MosaicCard data={featured} featured />
        {wide('mt-3')}
        <MosaicCardsCarousel id={id || 'mosaic-cards'} items={items} />
      </div>

      {/* Desktop: auto-placement fills columns 2-3 around the row-spanning tile,
          drops item five under it, and lets the photo close the row. */}
      <div className="mt-10 hidden grid-cols-3 gap-3 lg:grid">
        <div className="row-span-2">
          <MosaicCard data={featured} featured />
        </div>

        {items.map((item, index) => (
          <MosaicCard key={index} data={item} />
        ))}

        {wide('col-span-2')}
      </div>
    </section>
  );
}
