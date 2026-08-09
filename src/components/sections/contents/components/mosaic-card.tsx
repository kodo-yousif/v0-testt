import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import { MosaicCardItem } from '../mosaic-cards';

/**
 * One mosaic tile: photo with a red half-width accent bar riding its top-right
 * edge, then title, description and — on the featured tile only — a red label.
 * `featured` swaps the wide crop for the tall one and widens the text block.
 */
export default function MosaicCard({
  data,
  featured = false,
}: {
  data: MosaicCardItem;
  featured?: boolean;
}) {
  return (
    <article className="flex h-full flex-col bg-white shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] lg:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]">
      {/* min-h-0: as a flex item the box would otherwise grow to the image's
          intrinsic height instead of holding the reserved aspect ratio. */}
      <div
        className={cn(
          'relative min-h-0 w-full shrink-0 overflow-hidden',
          featured
            ? // The featured photo is square, so the mobile band has to crop from
              // the top or it cuts the technician's head off.
              'aspect-440/230 lg:aspect-373/375 [&_img]:object-top! lg:[&_img]:object-center!'
            : 'aspect-440/240 lg:aspect-373/175'
        )}
      >
        <CustomImage src={data.image} alt={data.imageAlt} />
        <div className="absolute top-0 right-0 h-2.5 w-1/2 bg-primary lg:h-3" />
      </div>

      <div
        className={cn(
          'flex flex-1 flex-col',
          featured ? 'px-6 pt-6 pb-7 lg:px-7.5 lg:pt-7' : 'px-6 pt-5 pb-6'
        )}
      >
        <h3
          className="toyota-book text-[22px] leading-[130%] text-black uppercase lg:text-[25.89px]"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

        <div
          className="mt-1.5 text-[15px] leading-[170%] font-light text-black lg:text-[18.06px]"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        {data.badge && (
          <div className="mt-auto flex pt-4">
            <span
              className="bg-primary px-3 py-2 text-[18px] leading-none text-white uppercase lg:text-[21.34px]"
              dangerouslySetInnerHTML={{ __html: data.badge }}
            />
          </div>
        )}
      </div>
    </article>
  );
}
