import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import { TimelinePhotoHighlight } from '../timeline-photo-form-banner';

/**
 * One benefit card from the row under the photo: title and outline icon on one
 * line, then a two-line sentence.
 *
 * `highlighted` is the design's alternating treatment — the red gradient lifted
 * off the row with a drop shadow, against the gray gradient of its neighbours.
 * The row is flush on desktop, so the lift needs the stacking context too.
 *
 * Both gradients are the design's own, inline rather than via the shared
 * `bg-card-gradient` class — that one is a different ramp and belongs to the
 * nav dropdowns.
 */
export default function TimelineHighlightCard({
  data,
}: {
  data: TimelinePhotoHighlight;
}) {
  return (
    <div
      className={cn(
        'flex flex-col px-3.5 py-2.5 xl:px-[18px] xl:py-4',
        data.highlighted
          ? 'relative z-10 bg-[linear-gradient(18deg,#C00000,#990000)] shadow-[0_4px_14px_rgba(0,0,0,0.28)]'
          : 'bg-[linear-gradient(45deg,#313131,#6B6B6B)]'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h4
          className="text-[14.42px] leading-[120%] font-semibold text-white uppercase"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />
        {/* Decorative — the title beside it carries the meaning. The artwork is
            already white on transparent. The assets have different aspect
            ratios (the car is far wider than it is tall), so the height is
            fixed and the width follows: squeezing them all into one square box
            would shrink the wide ones against the tall ones. */}
        <CustomImage
          alt=""
          src={data.icon}
          className="h-5 w-auto shrink-0 [&_img]:h-full [&_img]:w-auto! [&_img]:object-contain! [&_img]:object-center"
        />
      </div>

      <div
        className="mt-1 text-[12.84px] leading-tight font-light text-white/85 xl:mt-1.5 xl:text-[8.84px]"
        dangerouslySetInnerHTML={{ __html: data.description }}
      />
    </div>
  );
}
