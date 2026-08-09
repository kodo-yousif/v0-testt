'use client';

import { CarouselItem } from '@/components/ui/carousel';
import type { NewsItem } from '@/lib/cms/get-news';
import NewsCard from './news-card';
import NewsFeedScroller from './news-feed-scroller';
import { useCallback, useState } from 'react';
import InfoListModal from '@/components/modals/info-list-modal';

export default function NewsFeedCarousel({
  items,
  id,
}: {
  items: NewsItem[];
  id: string;
}) {
  const [openedCardIndex, setOpenedCardIndex] = useState<number | undefined>(
    undefined
  );

  const modalClose = useCallback(() => setOpenedCardIndex(undefined), []);

  // The modal has always shown the desktop cover on mobile too — no mobileImage
  // is passed on purpose.
  const parsedItems = items.map(item => ({
    image: item.image || undefined,
    title: item.title,
    description: item.description,
  }));

  return (
    <div>
      <InfoListModal
        id={id}
        items={parsedItems}
        onClose={modalClose}
        defaultActive={openedCardIndex}
        className="[&_.close-icon]:top-6 [&_.close-icon]:right-6 [&_.close-icon]:shadow! [&_.close-icon]:shadow-black/30 md:[&_.close-icon]:top-8 md:[&_.close-icon]:right-8"
      />

      <div className="w-full overflow-x-clip">
        <NewsFeedScroller play={!openedCardIndex} items={items}>
          {items.map((card, index) => (
            <CarouselItem
              key={card.id || '' + index}
              className="basis-auto pl-2 md:pl-4 lg:hover:[&>div]:scale-105"
            >
              <NewsCard onOpen={() => setOpenedCardIndex(index)} data={card} />
            </CarouselItem>
          ))}
        </NewsFeedScroller>
      </div>
    </div>
  );
}
