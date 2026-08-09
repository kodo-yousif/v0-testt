import SectionHeading from '@/components/general/section-heading';
import ResultCardsMobile from './components/result-cards-mobile';
import ResultCardsDesktop from './components/result-cards-desktop';
import { SectionBaseProps } from '@/types/section';

export type Testimonial = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

export type ResultCard = {
  title: string;
  subtitle: string;
  footer: string;
  icon: string;
};

export type ResultCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  testimonial: Testimonial;
  cards: ResultCard[];
};

export default function ResultCards({
  id,
  title,
  description,
  testimonial,
  cards,
}: ResultCardsProps) {
  return (
    <section id={id}>
      <SectionHeading
        title={title}
        classNames="container"
        descriptionElement={
          <div
            className="paragraph mt-5 md:hidden"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        }
      />

      {cards.length > 0 && testimonial && (
        <>
          <ResultCardsDesktop
            cards={cards}
            testimonial={testimonial}
            description={description}
          />

          <ResultCardsMobile cards={cards} testimonial={testimonial} />
        </>
      )}
    </section>
  );
}
