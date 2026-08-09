'use client';

import { useState } from 'react';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton from '@/components/sections/components/cta-button';
import SpecIcon from '@/components/sections/components/spec-icon';
import { cn } from '@/lib/utils';
import { ModelLineupItem } from '../model-lineup-cards';

/**
 * One lineup card: a photo gallery with dash indicators, the red half-width
 * accent belt, model name, blurb, a 3-column icon spec grid, the starting price
 * and a CTA. The button ships filled on mobile and fills on card hover from md
 * up — the same interaction as `model-spec-card`.
 */
export default function ModelLineupCard({
  item,
  priceLabel,
}: {
  item: ModelLineupItem;
  priceLabel: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <article className="group/card flex h-full flex-col bg-white shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]">
      {/* min-h-0: as a flex item the box would otherwise grow to the image's
          intrinsic height instead of holding the reserved aspect ratio. */}
      <div className="relative aspect-1433/789 min-h-0 w-full shrink-0 overflow-hidden">
        {item.images.map((image, index) => (
          <CustomImage
            key={index}
            src={image.image}
            alt={image.imageAlt}
            sizes="(min-width: 768px) 25vw, 90vw"
            className={cn(
              'absolute inset-0 size-full transition-opacity duration-500',
              index === active ? 'opacity-100' : 'opacity-0'
            )}
          />
        ))}

        {item.images.length > 1 && (
          <div className="absolute bottom-2.25 left-1/2 flex -translate-x-1/2 gap-1.25">
            {item.images.map((image, index) => (
              <button
                key={index}
                type="button"
                aria-label={image.imageAlt}
                aria-current={index === active}
                onClick={() => setActive(index)}
                className={cn(
                  'h-0.75 w-3.25 cursor-pointer transition-colors',
                  index === active ? 'bg-white' : 'bg-white/45'
                )}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-1.75 h-2 w-1/2 self-end bg-primary" />

      <div className="flex flex-1 flex-col px-3.5 pt-3.25 pb-4.75 md:px-5.5">
        <h3
          className="text-[25px] leading-[120%] font-light text-[#1e1e1e] md:text-[23px]"
          dangerouslySetInnerHTML={{ __html: item.title }}
        />

        <div
          className="mt-2 line-clamp-3 text-[16px] leading-[160%] font-light text-[#9c9c9c] md:text-[14px]"
          dangerouslySetInnerHTML={{ __html: item.description }}
        />

        {/* Columns are content-sized so the longest label ("12.1 L / 100 km")
            never wraps, and `justify-between` spreads the leftover width across
            the gaps — the card is far wider than 360px at some breakpoints, and
            packing the columns left would leave the row lopsided. */}
        <ul className="ms-0 mt-4 grid grid-cols-[auto_auto_auto] justify-between gap-x-2 gap-y-2.5 md:gap-x-3.5">
          {item.specs.map((spec, index) => (
            <li
              key={index}
              className="flex items-center gap-1.25 text-[14px] font-light text-[#1e1e1e] md:text-[12.76px]"
            >
              <SpecIcon src={spec.icon} className="size-3.75 md:size-3.5" />
              <span dangerouslySetInnerHTML={{ __html: spec.label }} />
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-baseline gap-1 pt-4.5">
          <span
            className="text-[14px] font-bold text-[#1e1e1e] md:text-[12px]"
            dangerouslySetInnerHTML={{ __html: priceLabel }}
          />
          <span
            className="text-[32px] leading-none font-light text-[#1e1e1e] md:text-[28px]"
            dangerouslySetInnerHTML={{ __html: item.price }}
          />
        </div>

        <CtaButton cta={item.cta} className="mt-3.5 block">
          <ToyotaButton
            variant="outline"
            text={item.cta.text ?? ''}
            className="min-h-13.75! w-full min-w-0! border-transparent! text-[16px] text-white! shadow-[1px_3px_12.6px_rgba(0,0,0,0.61)] md:min-h-11.75! md:border-black! md:text-[13px] md:text-black! md:shadow-none md:group-hover/card:border-transparent! md:group-hover/card:text-white! md:group-hover/card:shadow-[1px_3px_12.6px_rgba(0,0,0,0.61)] [&_.btn-bg]:opacity-100! md:[&_.btn-bg]:opacity-0! md:group-hover/card:[&_.btn-bg]:opacity-100!"
          />
        </CtaButton>
      </div>
    </article>
  );
}
