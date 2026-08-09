import { ExternalLink, MapPin } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton from '@/components/sections/components/cta-button';
import { DealerCardItem } from '../dealer-cards';

/**
 * Dealer card: photo, red half-width accent bar aligned right, dealer name,
 * a pinned address line and an outlined link button carrying an external-link
 * glyph. Shared by the desktop grid and the mobile carousel.
 */
export default function DealerCard({ data }: { data: DealerCardItem }) {
  return (
    <article className="flex h-full flex-col bg-white shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] md:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]">
      {/* min-h-0: as a flex item the box would otherwise grow to the image's
          intrinsic height instead of holding the reserved aspect ratio. */}
      <div className="aspect-3/1 min-h-0 w-full shrink-0 overflow-hidden">
        <CustomImage
          src={data.image}
          mobileSrc={data.mobileImage}
          alt={data.imageAlt}
        />
      </div>

      <div className="h-1.25 w-1/2 self-end bg-primary md:h-1.75" />

      <div className="flex flex-1 flex-col px-8 pt-6 pb-7 md:px-10 md:pt-7 md:pb-8">
        <h3
          className="toyota-book text-[20px] leading-[130%] text-[#1e1e1e] md:text-[26px]"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

        <address className="mt-2.5 flex items-start gap-2 text-[12px] font-light text-[#8c8c8c] not-italic md:mt-3 md:text-[13px]">
          <MapPin
            aria-hidden
            strokeWidth={1.5}
            className="mt-px size-3.25 shrink-0 md:size-3.5"
          />
          <span dangerouslySetInnerHTML={{ __html: data.address }} />
        </address>

        <div className="mt-auto flex justify-center pt-6 md:pt-7">
          <CtaButton cta={data.cta}>
            <ToyotaButton
              variant="outline"
              className="border-primary! text-[15px] md:text-[16px]"
            >
              <span className="flex items-center gap-2.5">
                <span
                  dangerouslySetInnerHTML={{ __html: data.cta.text || '' }}
                />
                <ExternalLink
                  aria-hidden
                  strokeWidth={1.5}
                  className="size-4.25 shrink-0"
                />
              </span>
            </ToyotaButton>
          </CtaButton>
        </div>
      </div>
    </article>
  );
}
