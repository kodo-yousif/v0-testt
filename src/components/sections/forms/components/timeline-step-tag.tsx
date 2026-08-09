import { cn } from '@/lib/utils';
import { TimelinePhotoStep } from '../timeline-photo-form-banner';

/**
 * One step tag laid over the photo: a big light step number beside a stacked
 * label and one-line note. Opaque on purpose — the dashed rail behind the row
 * runs edge to edge and these tags are what mask it down to the gaps.
 *
 * `highlighted` is the design's treatment for the middle step: the red gradient
 * instead of the gray one. Both ramps are shared with the benefit cards under
 * the photo — see `timeline-highlight-card.tsx`.
 */
export default function TimelineStepTag({ data }: { data: TimelinePhotoStep }) {
  return (
    <div
      className={cn(
        'flex h-full items-center gap-2.5 px-2.5 py-1.5 xl:gap-3.5 xl:px-4 xl:py-3',
        data.highlighted
          ? 'bg-[linear-gradient(18deg,#C00000,#990000)]'
          : 'bg-[linear-gradient(45deg,#313131,#6B6B6B)]'
      )}
    >
      <span
        className="text-[27.88px] leading-none font-light text-white"
        dangerouslySetInnerHTML={{ __html: data.number }}
      />

      <div>
        <h4
          className="text-[12px] leading-[120%] font-semibold text-white uppercase"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />
        <div
          className="mt-1 text-[10px] leading-[120%] font-light text-white/75 xl:text-[9.14px]"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />
      </div>
    </div>
  );
}
