import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';

type Card = {
  /** May contain inline HTML (e.g. gradient spans). */
  value: string;
  description: string;
};

export type ImageBasedContentProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  imageAspect?: string;
  /** Separate image for small screens; omit to show `image` everywhere. */
  mobileImage?: string;
  mobileImageAspect?: string;
  imageAlt: string;
  cards?: Card[];
};

function StatCard({ card }: { card: Card }) {
  return (
    <div className="flex items-stretch bg-white shadow-[0.86px_15.56px_24.37px_rgba(38,38,38,0.12)]">
      <div className="w-1 shrink-0 bg-hev-gradient" />
      <div className="flex flex-col gap-1 px-4 py-4 lg:px-6 lg:py-5">
        <div
          className="toyota-type text-[28px] font-bold lg:text-[40px]"
          dangerouslySetInnerHTML={{ __html: card?.value || '' }}
        />
        <div
          className="text-[12px] font-light text-black lg:text-[18px]"
          dangerouslySetInnerHTML={{ __html: card.description }}
        />
      </div>
    </div>
  );
}

export default function ImageBasedContent({
  id,
  title,
  description,
  image,
  imageAspect,
  mobileImage,
  mobileImageAspect,
  imageAlt,
  cards,
}: ImageBasedContentProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <div
        className="paragraph"
        dangerouslySetInnerHTML={{ __html: description || '' }}
      />

      {!!cards?.length && (
        <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-4 lg:gap-4">
          {cards.map(card => (
            <StatCard key={card.value} card={card} />
          ))}
        </div>
      )}

      <CustomImage
        src={image}
        alt={imageAlt}
        aspectRatio={imageAspect}
        className={cn(
          'pointer-events-none mt-10 h-auto w-full object-contain',
          mobileImage && 'hidden lg:block'
        )}
      />
      {mobileImage && (
        <CustomImage
          src={mobileImage}
          alt={imageAlt}
          aspectRatio={mobileImageAspect}
          className="pointer-events-none mt-8 block h-auto w-full object-contain lg:hidden"
        />
      )}
    </section>
  );
}
