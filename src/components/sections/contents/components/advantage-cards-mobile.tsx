import CustomImage from '@/components/general/custom-image';
import { AdvantageCard } from '../advantage-cards';

export default function AdvantageCardsMobile({
  cards,
}: {
  cards: AdvantageCard[];
}) {
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:grid-rows-2 md:gap-6 lg:hidden">
      {cards.map((card, index) => (
        <div
          key={card.title + index}
          className="relative flex flex-col overflow-hidden bg-white shadow-[0.37px_6.74px_10.56px_0px_rgba(56,56,56,0.17)] transition duration-300"
        >
          <div className="absolute top-0 right-0 z-10 h-1 w-1/2 bg-primary" />
          <CustomImage
            src={card.icon}
            alt="service icon"
            className="absolute top-4 left-4 z-10 size-[35px] translate-y-1"
          />
          <div className="flex h-full flex-col pt-4">
            <div className="mx-auto flex w-full flex-1 items-center justify-center px-2">
              <div className="-mb-4 w-[90%]">
                <CustomImage
                  src={card.image}
                  alt="service icon"
                  className="relative! aspect-square flex-1 *:object-contain"
                />
              </div>
            </div>
            <h2
              className="pb-3 text-center text-[14px] font-light"
              dangerouslySetInnerHTML={{ __html: card.title }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
