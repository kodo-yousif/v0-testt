'use client';

import { ChevronRightIcon } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import PromoInfoDialog from '@/components/sections/components/promo-info-dialog';
import { Promotion } from '@/types/promotion';

export default function PromoCard({ promotion }: { promotion: Promotion }) {
  return (
    <article
      id={promotion.slug}
      className="relative flex h-full flex-col bg-white shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] transition-transform duration-300 md:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)] lg:hover:scale-102"
    >
      <div className="aspect-471/226 w-full shrink-0 overflow-hidden">
        <CustomImage
          src={promotion.image}
          mobileSrc={promotion.mobileImage}
          alt={promotion.imageAlt}
        />
      </div>

      {/* Corner ribbon. The asset carries its own folded tails, so it hangs
          slightly off the card corner instead of being clipped by the image —
          which is what makes it read as wrapped. Its band runs top edge → right
          edge of the square, and the label rides that band's centre line, which
          crosses the square at 61%/38% — not its diagonal. */}
      <div className="pointer-events-none absolute -top-1 -right-1 aspect-square w-[36%] max-w-36">
        <CustomImage src="/promo-ribbon.avif" alt="" className="size-full" />
        <span
          className="absolute top-[38%] left-[61%] w-[110%] -translate-x-1/2 -translate-y-1/2 rotate-45 truncate px-2 text-center text-[10px] leading-4 font-medium text-white md:text-[11px]"
          dangerouslySetInnerHTML={{ __html: promotion.ribbon }}
        />
      </div>

      <div className="mt-0.5 h-1 w-1/2 self-end bg-primary md:mt-1 md:h-2" />

      <div className="flex grow flex-col items-start gap-3 px-6 pt-1 pb-6 md:gap-4 md:px-7 md:pt-2 md:pb-8">
        <div
          className="text-[14px] leading-none font-semibold text-black/70 md:text-[15px]"
          dangerouslySetInnerHTML={{ __html: promotion.category }}
        />

        <h3
          className="toyota-book text-[28px] leading-tight md:text-[33px]"
          dangerouslySetInnerHTML={{ __html: promotion.title }}
        />

        <div
          className="text-[14px] leading-tight font-light text-black/60 md:text-[15px]"
          dangerouslySetInnerHTML={{ __html: promotion.summary }}
        />

        <PromoInfoDialog data={promotion.dialog}>
          <button
            type="button"
            className="mt-auto flex cursor-pointer items-center gap-1.5 pt-4 text-[12px] font-light text-black/60 transition-colors hover:text-primary md:text-[13px]"
          >
            <span dangerouslySetInnerHTML={{ __html: promotion.linkText }} />
            <ChevronRightIcon className="size-3.5" strokeWidth={1.5} />
          </button>
        </PromoInfoDialog>
      </div>
    </article>
  );
}
