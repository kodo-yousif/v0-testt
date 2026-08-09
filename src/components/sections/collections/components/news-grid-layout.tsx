'use client';

import { useCallback, useMemo, useState } from 'react';
import InfoListModal from '@/components/modals/info-list-modal';
import NewsGridDesktop from './news-grid-desktop';
import NewsGridMobile from './news-grid-mobile';
import type { NewsGridItem } from './news-grid-card';

export default function NewsGridLayout({
  items,
  id,
}: {
  items: NewsGridItem[];
  id: string;
}) {
  /**
   * Unlike the homepage feed, this modal holds a single article and never
   * scrolls on to the next one — so it is always handed a one-item list.
   * `activeIndex` picks which article that is and survives closing (keeping the
   * carousel mounted with real content), while `openIndex` only toggles the
   * dialog: `undefined` closed, `0` open on that lone slide.
   */
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | undefined>(undefined);

  const open = useCallback((index: number) => {
    setActiveIndex(index);
    setOpenIndex(0);
  }, []);

  const close = useCallback(() => setOpenIndex(undefined), []);

  const indexedItems = useMemo(
    () => items.map((item, index) => ({ item, index })),
    [items]
  );

  const active = items[activeIndex];

  const modalItems = useMemo(
    () =>
      active
        ? [
            {
              title: active.title,
              description: active.description,
              image: active.image,
            },
          ]
        : [],
    [active]
  );

  if (!items.length) return null;

  return (
    <div>
      <InfoListModal
        id={id}
        items={modalItems}
        onClose={close}
        defaultActive={openIndex}
        className="[&_.close-icon]:top-6 [&_.close-icon]:right-6 [&_.close-icon]:shadow! [&_.close-icon]:shadow-black/30 md:[&_.close-icon]:top-8 md:[&_.close-icon]:right-8"
      />

      <NewsGridDesktop items={indexedItems} onOpen={open} />
      <NewsGridMobile items={indexedItems} onOpen={open} />
    </div>
  );
}
