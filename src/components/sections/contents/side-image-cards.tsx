import { ChevronRightIcon } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';

type SideImageCardItem = {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  /**
   * Colour of the belt running down the card's right edge: `red` or `blue`.
   * Kept a plain string because content JSON widens literals (same as CtaData).
   */
  accent: string;
  cta: CtaData;
};

export type SideImageCardsProps = SectionBaseProps & {
  title: string;
  items: SideImageCardItem[];
};

const ACCENT_CLASS: Record<string, string> = {
  red: 'bg-primary',
  blue: 'bg-[#0B4EA2]',
};

/**
 * Horizontal cards — photo on the left, copy on the right, accent belt down the
 * far right edge — stacked on mobile and laid out 2×2 on desktop.
 */
export default function SideImageCards({
  id,
  title,
  items,
}: SideImageCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      {/* Desktop fills column-first (grid-flow-col over two explicit rows), so
          the mobile stacking order is also the design's desktop column order. */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-flow-col md:grid-cols-2 md:grid-rows-2 md:gap-x-3.5 md:gap-y-5">
        {items.map((item, index) => (
          <article
            key={index}
            className="flex bg-white shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] md:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]"
          >
            {/* Narrower photo through the tablet range: at two columns a 264px
                image leaves the copy ~40px and the card bursts its column. */}
            <div className="relative min-h-20.5 w-[33%] shrink-0 md:min-h-46.75 md:w-40 lg:w-66">
              <CustomImage
                src={item.image}
                alt={item.imageAlt}
                className="absolute inset-0 size-full"
              />
            </div>

            {/* min-w-0: without it the copy's min-content width props the card
                open past its grid column and pushes the whole page sideways. */}
            <div className="flex min-w-0 flex-1 flex-col px-5 py-3 md:pt-9 md:pb-6 lg:px-8">
              <h3
                className="toyota-book text-[17px] leading-[120%] text-black uppercase md:text-[23px]"
                dangerouslySetInnerHTML={{ __html: item.title }}
              />

              <div
                className="mt-2 text-[11px] leading-[140%] font-light text-black md:mt-2.5 md:text-[15px]"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />

              <CtaButton cta={item.cta} className="mt-auto w-fit pt-3">
                <span className="flex items-center gap-1.5 text-[10.5px] font-light text-[#979797] transition-colors hover:text-primary md:text-[13px]">
                  <span
                    dangerouslySetInnerHTML={{ __html: item.cta.text || '' }}
                  />
                  <ChevronRightIcon className="size-3.5" strokeWidth={1.5} />
                </span>
              </CtaButton>
            </div>

            <div
              className={cn(
                'w-[6.5px] shrink-0 md:w-2',
                ACCENT_CLASS[item.accent]
              )}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
