'use client';

import CustomImage from '@/components/general/custom-image';
import {
  IndexedNewsItem,
  NewsHoverCard,
  NewsItemClickHandler,
  NewsMeta,
  NewsOpenButton,
} from './news-grid-card';

/**
 * Mobile keeps the lead article expanded and turns the rest into a compact
 * thumbnail list. The list is capped at roughly four rows and scrolls from the
 * fifth one on. The negative inline margin gives the hover card room to bleed
 * without the capped scroller clipping it — it stays inside `standard-padding`.
 */
export default function NewsGridMobile({
  items,
  onOpen,
}: {
  items: IndexedNewsItem[];
  onOpen: NewsItemClickHandler;
}) {
  const [lead, ...rest] = items;

  return (
    <div className="md:hidden">
      <article className="group relative">
        <NewsHoverCard className="-inset-4" />

        <div className="relative">
          <div className="w-full overflow-hidden">
            <CustomImage
              priority
              src={lead.item.image}
              alt={lead.item.imageAlt}
              className="aspect-720/345"
              sizes="100vw"
            />
          </div>

          <h3
            className="mt-5 line-clamp-3 text-[22.89px] leading-[135%] font-bold text-black uppercase"
            dangerouslySetInnerHTML={{ __html: lead.item.title }}
          />

          <div
            className="mt-4 line-clamp-3 text-[11.82px] leading-[160%] font-light text-black"
            dangerouslySetInnerHTML={{ __html: lead.item.description }}
          />

          <NewsMeta item={lead.item} className="mt-5 text-[11.8px]" />
        </div>

        <NewsOpenButton
          title={lead.item.title}
          onClick={() => onOpen(lead.index)}
        />
      </article>

      {/* `list-none ms-0` cancels the global `ul` bullet/indent from globals.css. */}
      {!!rest.length && (
        <ul className="mac-scroll -mx-3 ms-0 mt-7 flex max-h-70 list-none flex-col gap-4 px-3 py-2 sm:max-h-80">
          {rest.map(({ item, index }) => (
            <li key={index}>
              <article className="group relative">
                <NewsHoverCard className="-inset-2" />

                <div className="relative flex items-center gap-3">
                  <div className="w-[28%] max-w-39 shrink-0 overflow-hidden">
                    <CustomImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="aspect-156/62"
                      sizes="30vw"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4
                      className="line-clamp-2 text-[16.15px] leading-[135%] font-bold text-black uppercase"
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    />

                    <NewsMeta item={item} className="mt-1.5 text-[11.8px]" />
                  </div>
                </div>

                <NewsOpenButton
                  title={item.title}
                  onClick={() => onOpen(index)}
                />
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
