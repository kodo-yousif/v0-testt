'use client';

import { useState } from 'react';
import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';

export type DesignHighlightCard = {
  image: string;
  imageAlt: string;
  title: string;
};

/**
 * The four feature photos under the design hero. Idle they all read normally
 * (only a bottom gradient carrying the caption); as soon as one is pointed at,
 * every *other* card dims and the pointed one gains the red belt.
 *
 * The hovered index is tracked in state rather than with `group-hover`, because
 * a CSS group would also fire while the pointer crosses the grid gap and flash
 * all four dark at once.
 */
export default function DesignHighlightCards({
  items,
  className,
}: {
  items: DesignHighlightCard[];
  className?: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-6',
        className
      )}
    >
      {items.map((item, index) => (
        <article
          key={index}
          onMouseEnter={() => setHovered(index)}
          // Guarded: entering the next card can land before this one's leave.
          onMouseLeave={() =>
            setHovered(current => (current === index ? null : current))
          }
        >
          {/* Always in flow so switching cards never nudges the row down. */}
          <div
            className={cn(
              'ml-auto h-1 w-1/2 bg-primary transition-opacity duration-300 md:h-1.5',
              hovered === index ? 'opacity-100' : 'opacity-0'
            )}
          />

          <div className="relative overflow-hidden">
            <CustomImage
              src={item.image}
              alt={item.imageAlt}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="aspect-5/3 w-full md:aspect-1440/1107"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/75 via-black/30 to-transparent" />

            <div
              className={cn(
                'pointer-events-none absolute inset-0 bg-black/55 transition-opacity duration-300',
                hovered !== null && hovered !== index
                  ? 'opacity-100'
                  : 'opacity-0'
              )}
            />

            {/* Rich text: the design breaks every caption after its first
                word, so the line break travels with the copy. */}
            <h3
              className="absolute inset-x-0 bottom-3 px-2 text-center text-[14.98px] leading-[121%] font-light text-white md:bottom-9.25 md:px-4 md:text-[28.56px]"
              dangerouslySetInnerHTML={{ __html: item.title }}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
