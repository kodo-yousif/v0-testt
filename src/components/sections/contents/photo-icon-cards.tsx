import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';
import PhotoIconCard from './components/photo-icon-card';
import PhotoIconCardsCarousel from './components/photo-icon-cards-carousel';

export type PhotoIconCardItem = {
  image: string;
  imageAlt: string;
  /** Red line icon sitting above the title. */
  icon: string;
  iconAlt: string;
  title: string;
  description: string;
};

export type PhotoIconCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  items: PhotoIconCardItem[];
};

/**
 * Row of photo cards, each with a red belt, line icon, title and a short
 * paragraph. Below md the row becomes a one-card-per-snap carousel with dots.
 */
export default function PhotoIconCards({
  id,
  title,
  description,
  items,
}: PhotoIconCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />

      <div className="md:hidden">
        <PhotoIconCardsCarousel id={id || 'photo-icon-cards'} items={items} />
      </div>

      {/* Two columns on tablets keeps each card near the width it was designed
          at instead of stretching the 12px body copy across half a screen. */}
      <div className="mt-6 hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <PhotoIconCard key={index} data={item} />
        ))}
      </div>
    </section>
  );
}
