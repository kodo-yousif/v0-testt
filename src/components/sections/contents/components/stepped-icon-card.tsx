import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import { cn } from '@/lib/utils';
import { SteppedIconCardItem } from '../stepped-icon-cards';

/**
 * One card: title at the top left, an oversized pale icon watermarked on the
 * right behind it, and the supporting sentence pinned to the bottom edge. The
 * red ToyotaBox belt runs the full width on mobile and only the right half from
 * md up, where the cards sit flush together and the belts read as one rule.
 */
export default function SteppedIconCard({
  data,
  className,
  iconClassName,
}: {
  data: SteppedIconCardItem;
  className?: string;
  /** Per-step icon overrides — see STEPS in the section. */
  iconClassName?: string;
}) {
  return (
    // The mobile floor keeps the card near the 350x247 it was designed at:
    // without it the copy alone leaves a squat box with the sentence riding up
    // under the title. From md the section's own ladder takes over.
    <ToyotaBox className={cn('flex min-h-60 flex-col', className)}>
      {/* Decorative: the icon only restates the title, so alt stays empty. The
          fixed box reserves the space; object-contain keeps each icon's own
          ratio inside it, and object-right pins the art to the box's right edge
          so icons of different widths share one gutter.

          From md the box is anchored to a percentage of the card's height
          rather than a fixed top offset: the cards in a row are deliberately
          different heights, so a fixed offset would leave the icon stranded near
          the belt on the tall ones. 36% is the safe default because it also
          clears the sentence on a card sitting at the base height — the taller
          steps buy back the roomier 42% via iconClassName. Both gutters match
          the copy's own padding (right-6 / right-[30px]); a tighter one read as
          the icon falling off the card edge. */}
      <div
        className={cn(
          'pointer-events-none absolute top-9 right-6 h-23 w-27 md:top-[36%] md:right-[30px] md:h-24 md:w-28 md:-translate-y-1/2',
          iconClassName
        )}
      >
        <CustomImage
          src={data.icon}
          alt=""
          className="*:object-contain *:object-right"
        />
      </div>

      {/* relative so the copy paints above the watermark it overlaps. */}
      {/* From md the belt is the only air above the title, which is what keeps
          the copy block the designed height with the sentence on the bottom
          edge; mobile needs its own top padding because the belt is thinner. */}
      <div className="relative flex flex-1 flex-col px-6 pt-6 pb-5 md:px-[30px] md:pt-0 md:pb-[30px]">
        {/* The right padding reserves the icon's column so the title wraps
            beside the watermark instead of running under it. pr-30 stops just
            inside the icon box (which starts 132px from the right edge): the
            art is object-right, so the slack is empty in every icon, and at
            24px the two-word titles need every pixel to stay on two lines. */}
        <h3
          className="pr-30 text-[24px] leading-[130%] font-light text-[#1e1e1e] md:pr-[50%] md:text-[25px] md:leading-[140%]"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

        {/* mt-auto on every breakpoint: the sentence is pinned to the bottom
            edge in the design, so the icon keeps the slack between the two. */}
        <div
          className="mt-auto pt-6 text-[16px] leading-[140%] font-light text-black md:pr-10 md:text-[17px]"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />
      </div>
    </ToyotaBox>
  );
}
