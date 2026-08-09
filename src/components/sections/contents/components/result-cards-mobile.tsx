import { FunctionComponent } from 'react';
import Card from './result-card';
import { ResultCard, Testimonial } from '../result-cards';

interface Props {
  cards: ResultCard[];
  testimonial: Testimonial;
}

const ResultCardsMobile: FunctionComponent<Props> = ({
  testimonial,
  cards,
}) => {
  return (
    <div className="standard-padding container py-10 lg:hidden">
      <div className="flex justify-between gap-4">
        <div className="w-1/2">
          <div
            className="text-[18px] text-[#464646]"
            dangerouslySetInnerHTML={{ __html: testimonial.title }}
          />
          <div
            className="text-[12px] font-light text-[#9e9e9e]"
            dangerouslySetInnerHTML={{ __html: testimonial.subtitle }}
          />

          <div
            className="relative mt-5 pb-4 text-[10px] font-light text-[#1e1e1e] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-primary"
            dangerouslySetInnerHTML={{ __html: testimonial.description }}
          />
        </div>
        <div className="-mts-3">{cards[0] && <Card {...cards[0]} />}</div>
      </div>
      <div className="mt-8 flex w-full items-start justify-between gap-4 sm:justify-center sm:gap-20">
        {cards[0] && (
          <Card className="ms-[1vw] shrink-0 sm:ms-[30vw]" {...cards[1]} />
        )}

        {cards[0] && (
          <Card
            className="me-[1vw] mt-[5vw] shrink-0 sm:me-[5vw]"
            {...cards[2]}
          />
        )}
      </div>
    </div>
  );
};

export default ResultCardsMobile;
