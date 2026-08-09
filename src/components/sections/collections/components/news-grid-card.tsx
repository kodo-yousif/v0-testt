'use client';

import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';

export type NewsGridItem = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Pre-formatted relative time ("5 hours ago") — localized in the content JSON. */
  timeLabel: string;
  location: string;
};

/** Cards are indexed so a click can address the right article in the modal. */
export type IndexedNewsItem = { item: NewsGridItem; index: number };

export type NewsItemClickHandler = (index: number) => void;

/**
 * Hover treatment shared by every news item: the block lifts into a white card.
 * It is an absolutely positioned sibling bleeding past the content instead of
 * padding on the item itself, so hovering never nudges the grid around it.
 */
export function NewsHoverCard({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute -inset-3 bg-white opacity-0 shadow-[0_10px_30px_rgba(56,56,56,0.18)] transition-opacity duration-300 group-hover:opacity-100',
        className
      )}
    />
  );
}

/** "5 hours ago | Dushanbe" */
export function NewsMeta({
  item,
  className,
}: {
  item: NewsGridItem;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 font-light text-black/47',
        className
      )}
    >
      <span dangerouslySetInnerHTML={{ __html: item.timeLabel }} />
      <span className="h-3.5 w-px shrink-0 bg-black/15" />
      <span dangerouslySetInnerHTML={{ __html: item.location }} />
    </div>
  );
}

/** Covers the whole item so the entire card is clickable and keyboard reachable. */
export function NewsOpenButton({
  title,
  onClick,
}: {
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <span className="sr-only">{title}</span>
    </button>
  );
}

/** Standard grid cell: image on top, title, teaser and meta below. */
export default function NewsGridCard({
  item,
  onOpen,
}: {
  item: NewsGridItem;
  onOpen: () => void;
}) {
  return (
    <article className="group relative flex flex-col">
      <NewsHoverCard />

      <div className="relative flex flex-1 flex-col">
        <div className="w-full overflow-hidden">
          <CustomImage
            src={item.image}
            alt={item.imageAlt}
            className="aspect-720/345"
            sizes="(min-width: 1024px) 25vw, 100vw"
          />
        </div>

        <h3
          className="mt-4 line-clamp-2 text-[15px] leading-[135%] font-bold text-black uppercase lg:text-[17.73px]"
          dangerouslySetInnerHTML={{ __html: item.title }}
        />

        {/*
         * No `flex-1` here: the card stretches to its grid row, and a growing
         * flex item defeats `line-clamp` (the -webkit-box just reveals more
         * lines). The meta row absorbs the slack with `mt-auto` instead.
         */}
        <div
          className="mt-3 line-clamp-3 text-sm leading-[160%] font-light text-black lg:text-[16.91px]"
          dangerouslySetInnerHTML={{ __html: item.description }}
        />

        <NewsMeta
          item={item}
          className="mt-auto pt-4 text-[13px] lg:text-[16.91px]"
        />
      </div>

      <NewsOpenButton title={item.title} onClick={onOpen} />
    </article>
  );
}
