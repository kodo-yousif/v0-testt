import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';
import AdvantageCardsMobile from './components/advantage-cards-mobile';
import AdvantageCardsDesktop from './components/advantage-cards-desktop';

export type AdvantageCard = {
  title: string;
  subtitle: string;
  image: string;
  icon: string;
};

export type AdvantageCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  cards: AdvantageCard[];
};

export default function AdvantageCards({
  id,
  title,
  description,
  cards,
}: AdvantageCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />
      <div className="mx-auto mt-10 w-full">
        <AdvantageCardsMobile cards={cards} />
        <AdvantageCardsDesktop cards={cards} />
      </div>
    </section>
  );
}
