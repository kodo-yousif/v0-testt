'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import NewsGridCard, {
  IndexedNewsItem,
  NewsHoverCard,
  NewsItemClickHandler,
  NewsMeta,
  NewsOpenButton,
} from './news-grid-card';

/**
 * The grid is 4 columns x 2 rows on desktop. The lead article eats three of
 * those eight cells, so only the first page can carry one — every following
 * page is a plain eight-card grid, which is what the design shows behind the
 * next arrow. Below `lg` the same pages reflow into two columns.
 */
const CELLS_PER_PAGE = 8;
const LEAD_CELLS = 3;

type NewsPage = { lead?: IndexedNewsItem; cards: IndexedNewsItem[] };

function buildPages(items: IndexedNewsItem[]): NewsPage[] {
  const [lead, ...rest] = items;
  const firstPageCards = rest.slice(0, CELLS_PER_PAGE - LEAD_CELLS);
  const pages: NewsPage[] = [{ lead, cards: firstPageCards }];

  for (let i = firstPageCards.length; i < rest.length; i += CELLS_PER_PAGE) {
    pages.push({ cards: rest.slice(i, i + CELLS_PER_PAGE) });
  }

  return pages;
}

/** Wide opener: headline column beside a large image, spanning three cells. */
function LeadArticle({
  item,
  onOpen,
}: {
  item: IndexedNewsItem;
  onOpen: NewsItemClickHandler;
}) {
  return (
    <article className="group relative col-span-2 flex items-start gap-6 lg:col-span-3 xl:gap-10">
      <NewsHoverCard />

      <div className="relative flex w-[42%] shrink-0 flex-col">
        <h3
          className="text-2xl leading-[130%] font-bold text-black uppercase lg:text-[31.84px]"
          dangerouslySetInnerHTML={{ __html: item.item.title }}
        />

        <div
          className="mt-5 line-clamp-4 text-base leading-[165%] font-light text-black lg:text-[18.91px] xl:mt-6"
          dangerouslySetInnerHTML={{ __html: item.item.description }}
        />

        <NewsMeta
          item={item.item}
          className="mt-6 text-sm lg:text-[16.91px] xl:mt-8"
        />
      </div>

      <div className="relative flex-1 overflow-hidden">
        <CustomImage
          src={item.item.image}
          alt={item.item.imageAlt}
          className="aspect-1200/686"
          sizes="(min-width: 1024px) 40vw, 55vw"
        />
      </div>

      <NewsOpenButton
        title={item.item.title}
        onClick={() => onOpen(item.index)}
      />
    </article>
  );
}

export default function NewsGridDesktop({
  items,
  onOpen,
}: {
  items: IndexedNewsItem[];
  onOpen: NewsItemClickHandler;
}) {
  const pages = useMemo(() => buildPages(items), [items]);
  const [page, setPage] = useState(0);

  return (
    <div className="hidden md:block">
      {/*
       * Every page is stacked into the same grid cell so the wrapper always
       * reserves the tallest one. The lead article is a little taller than a
       * plain card row, and without this the pagination row would jump as you
       * page through. Inactive pages just fade out.
       */}
      <div className="grid">
        {pages.map(({ lead, cards }, pageIndex) => (
          <div
            key={pageIndex}
            inert={pageIndex !== page}
            className={cn(
              'col-start-1 row-start-1 grid grid-cols-2 gap-x-5 gap-y-10 transition-opacity duration-500 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12',
              pageIndex === page
                ? 'opacity-100'
                : 'pointer-events-none opacity-0'
            )}
          >
            {lead && <LeadArticle item={lead} onOpen={onOpen} />}

            {cards.map(({ item, index }) => (
              <NewsGridCard
                key={index}
                item={item}
                onOpen={() => onOpen(index)}
              />
            ))}
          </div>
        ))}
      </div>

      {pages.length > 1 && (
        <div className="mt-14 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="Previous news page"
            disabled={page === 0}
            onClick={() => setPage(p => Math.max(0, p - 1))}
            className="flex h-9 w-11 cursor-pointer items-center justify-center border border-black/70 text-black transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ArrowLeft className="size-4" />
          </button>

          <div className="flex items-center gap-3.5">
            {pages.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`News page ${index + 1}`}
                aria-current={index === page}
                onClick={() => setPage(index)}
                className={cn(
                  'size-2.5 cursor-pointer rounded-full transition',
                  index === page
                    ? 'bg-primary'
                    : 'bg-black/20 hover:bg-black/40'
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next news page"
            disabled={page >= pages.length - 1}
            onClick={() => setPage(p => Math.min(pages.length - 1, p + 1))}
            className="flex h-9 w-11 cursor-pointer items-center justify-center bg-primary text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-primary"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
