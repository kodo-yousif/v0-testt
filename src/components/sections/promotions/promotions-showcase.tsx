import { SectionBaseProps } from '@/types/section';
import { FeaturedPromotion, Promotion } from '@/types/promotion';
import PromoHeroSlideshow from './components/promo-hero-slideshow';
import PromoCardsCarousel from './components/promo-cards-carousel';

export type PromotionsShowcaseProps = SectionBaseProps & {
  /** Cards-block heading (HTML allowed). */
  title: string;
  /** Cards-block intro paragraph (HTML allowed). */
  description: string;
  /** Carousel arrow labels — screen-reader only. */
  previousLabel: string;
  nextLabel: string;
  /** Dot label, suffixed with the slide number ("Слайд" → "Слайд 3"). */
  slideLabel: string;
  items: Promotion[];
};

/**
 * Two views of ONE promotions list: the `featured` entries run as full-bleed
 * hero slides, the whole list fills the cards carousel underneath, and both
 * open the same promo dialog. Kept as a single section because the two blocks
 * are the same data — a page can never fall out of sync with itself, and the
 * CMS feed later replaces exactly one prop.
 */
export default function PromotionsShowcase({
  id,
  title,
  items,
  nextLabel,
  slideLabel,
  description,
  previousLabel,
}: PromotionsShowcaseProps) {
  const sectionId = id ?? 'promotions';

  if (!items.length) return null;

  const featured = items.filter(
    (item): item is FeaturedPromotion => item.featured && !!item.hero
  );

  return (
    // The cards carousel deliberately does not clip its track (so card shadows
    // survive) — this wrapper is what keeps the off-screen part of that track
    // off the page's horizontal scroll, far enough out that no shadow is cut.
    <section id={sectionId} className="virtual-main overflow-x-clip">
      {featured.length > 0 && (
        <PromoHeroSlideshow id={`${sectionId}-slideshow`} items={featured} />
      )}

      <PromoCardsCarousel
        items={items}
        title={title}
        nextLabel={nextLabel}
        slideLabel={slideLabel}
        description={description}
        id={`${sectionId}-cards`}
        previousLabel={previousLabel}
      />
    </section>
  );
}
