import { Fragment } from 'react';
import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import { AdvantageCard } from '../advantage-cards';

export default function AdvantageCardsDesktop({
  cards,
}: {
  cards: AdvantageCard[];
}) {
  return (
    <div className="hidden auto-rows-auto grid-cols-3 gap-4 lg:grid xl:gap-x-8 xl:gap-y-[30px] 2xl:gap-x-[42px]">
      {cards.map((card, index) => (
        <div
          style={{ order: index === cards.length - 1 ? 2 : index }}
          className={cn(
            'group relative flex flex-col overflow-hidden bg-white shadow-[0.93px_16.66px_26.09px_0px_rgba(56,56,56,0.17)] transition duration-300',
            {
              'row-span-2': [0, 1, 5].includes(index),
            }
          )}
          key={card.title + index}
        >
          <div className="absolute top-0 right-0 h-[7px] w-1/2 bg-primary" />
          <h2 className="flex shrink-0 items-center gap-4 ps-8 pt-6 text-xl font-light 2xl:text-[28px]">
            <CustomImage
              src={card.icon}
              alt="service icon"
              className="size-[40px] translate-y-1"
            />
            <span dangerouslySetInnerHTML={{ __html: card.title }} />
          </h2>

          <div
            className={cn('flex flex-1 shrink-0 pt-4', {
              'flex-col justify-between gap-4': [0, 1, 5].includes(index),
            })}
          >
            {[0, 1, 5].includes(index) && (
              <Fragment>
                <CustomImage
                  src={card.image}
                  alt="service icon"
                  className="relative! mx-auto aspect-370/272 size-[95%] object-contain transition-transform duration-300 *:object-contain group-hover:scale-105"
                />

                <div
                  className="shrink-0 px-8 pb-8 text-[17px] font-light"
                  dangerouslySetInnerHTML={{ __html: card.subtitle }}
                />
              </Fragment>
            )}

            {![0, 1, 5].includes(index) && (
              <div className="flex h-full flex-row-reverse items-center ps-8 pe-5 pb-5">
                <div className="flex h-full flex-[50%] shrink items-center justify-center self-start object-contain">
                  <CustomImage
                    src={card.image}
                    alt="service icon"
                    className="aspect-163/127 transition-transform duration-300 *:object-contain group-hover:scale-105"
                  />
                </div>
                <div
                  className="flex-[50%] text-[17px] font-light"
                  dangerouslySetInnerHTML={{ __html: card.subtitle }}
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
