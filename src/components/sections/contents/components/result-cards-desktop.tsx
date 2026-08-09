import CustomImage from '@/components/general/custom-image';
import { FunctionComponent } from 'react';
import Card from './result-card';
import { ResultCard, Testimonial } from '../result-cards';

interface Props {
  description: string;
  cards: ResultCard[];
  testimonial: Testimonial;
}

const ResultCardsDesktop: FunctionComponent<Props> = ({
  cards,
  description,
  testimonial,
}) => {
  return (
    <div className="standard-padding container hidden min-h-[450px] items-stretch gap-4 pt-12 pb-8 lg:flex">
      <div className="flex h-full w-[55%] flex-col justify-between gap-20">
        <div
          className="paragraph"
          dangerouslySetInnerHTML={{ __html: description }}
        />
        <div>
          <div className="h-[2px] w-[80%] bg-primary" />
          <div className="flex items-end gap-8">
            <CustomImage
              src={testimonial.image}
              className="mt-10 aspect-square size-[180px]"
            />
            <div>
              <div
                className="text-[#464646] *:text-[24px]"
                dangerouslySetInnerHTML={{ __html: testimonial.title }}
              />

              <div
                className="font-light text-[#9e9e9e] *:text-[20px]"
                dangerouslySetInnerHTML={{ __html: testimonial.subtitle }}
              />

              <div
                className="paragraph relative mt-5 pb-4 text-[#1e1e1e] *:text-[15px]! *:font-light! after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:w-[130%] after:bg-primary"
                dangerouslySetInnerHTML={{ __html: testimonial.description }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-[45%] justify-center gap-[5vw]">
        <div className="mt-[4vw] flex h-full items-center">
          {cards[0] && <Card className="shrink-0" {...cards[0]} />}
        </div>
        <div className="flex h-full flex-col items-center justify-center gap-[7vw]">
          {cards[1] && (
            <Card className="ml-[5vw] shrink-0 lg:ml-0!" {...cards[1]} />
          )}

          {cards[2] && <Card className="ml-[-5vw] shrink-0" {...cards[2]} />}
        </div>
      </div>
    </div>
  );
};

export default ResultCardsDesktop;
