import CustomImage from '@/components/general/custom-image';
import { PhotoIconCardItem } from '../photo-icon-cards';

/**
 * One card: photo on top, a red half-width belt splitting it from the copy
 * block, then the line icon, title and supporting sentence.
 */
export default function PhotoIconCard({ data }: { data: PhotoIconCardItem }) {
  return (
    <article className="flex h-full flex-col bg-white shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] md:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]">
      {/* min-h-0: as a flex item the box would otherwise grow to the image's
          intrinsic height instead of holding the reserved aspect ratio. The
          mobile crop is wider than the desktop one. */}
      <div className="relative aspect-video min-h-0 w-full shrink-0 overflow-hidden md:aspect-368/239">
        <CustomImage src={data.image} alt={data.imageAlt} />
      </div>

      {/* The belt rides the top of the copy block, so it reads as a rule under
          the photo instead of covering it. */}
      <div className="relative flex flex-1 flex-col px-5 pt-2 pb-2.5">
        <div className="absolute top-0 right-0 h-[5.73px] w-1/2 bg-primary md:h-[5.4px]" />

        <CustomImage
          src={data.icon}
          alt={data.iconAlt}
          className="size-14 shrink-0 *:object-contain md:size-12"
        />

        <h3
          className="mt-3 text-[20.59px] leading-[130%] font-semibold text-[#1e1e1e] md:text-[19.39px]"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

        <div
          className="mt-1.5 text-[12.01px] leading-[140%] font-light text-[#58595b] md:text-[11.31px]"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />
      </div>
    </article>
  );
}
