import SectionHeading from '@/components/general/section-heading';
import { CtaData } from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';
import DealerCard from './components/dealer-card';
import DealerCardsMobile from './components/dealer-cards-mobile';

export type DealerCardItem = {
  title: string;
  address: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  cta: CtaData;
};

export type DealerCardsProps = SectionBaseProps & {
  title: string;
  items: DealerCardItem[];
};

/**
 * Closing "other dealers" strip: left-aligned heading, then a 3-up card grid on
 * desktop and a one-card-per-snap carousel with dots on mobile.
 */
export default function DealerCards({ id, title, items }: DealerCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <DealerCardsMobile id={id || 'dealer-cards'} items={items} />

      <div className="mt-10 hidden gap-[30px] md:grid md:grid-cols-3">
        {items.map((item, index) => (
          <DealerCard key={index} data={item} />
        ))}
      </div>
    </section>
  );
}
