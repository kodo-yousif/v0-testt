'use client';

import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';
import { ExternalLinkIcon, MapPinIcon } from 'lucide-react';

export type DealerMapCardProps = {
  /** Dealer name — the card's heading. */
  name: string;
  /** City line under the name, e.g. "Ташкент (Узбекистан)". */
  city: string;
  /** Short blurb under the city line. */
  description: string;
  image: string;
  imageAlt: string;
  /** Blob-hosted `general-use` flag, e.g. "/general-use/taj-flag.avif". */
  flag: string;
  flagAlt: string;
  /** Google Maps directions link, built from the dealer's coordinates. */
  directionsUrl: string;
  directionsText: string;
};

/**
 * The dealer card that rides the map marker: photo, name + country flag, city,
 * a short blurb and an outlined directions button. Fixed width — the leaflet
 * popup measures it and the anchoring in `single-dealer-leaflet-map` is built
 * around it.
 */
export default function DealerMapCard({
  name,
  city,
  description,
  image,
  imageAlt,
  flag,
  flagAlt,
  directionsUrl,
  directionsText,
}: DealerMapCardProps) {
  return (
    <div className="w-77 bg-white shadow-[0.93px_16.66px_26.09px_0_rgba(56,56,56,0.17)]">
      <CustomImage
        src={image}
        alt={imageAlt}
        className="aspect-944/457 w-full"
      />

      <ToyotaBox className="shadow-none! [&_.belt]:h-[6px]">
        <div className="px-[30px] pt-[15px] pb-5 text-left">
          <div className="flex items-start justify-between gap-3">
            <h3
              className="text-[20px] leading-[120%]"
              dangerouslySetInnerHTML={{ __html: name }}
            />
            <CustomImage
              StaticIImage
              src={flag}
              alt={flagAlt}
              className="mt-1 aspect-43/28 w-[25px] shrink-0"
            />
          </div>

          <div className="mt-2 flex items-center gap-1.5 text-[13px] font-light text-[#8f8f8f]">
            <MapPinIcon className="size-[14px] shrink-0" />
            <span dangerouslySetInnerHTML={{ __html: city }} />
          </div>

          <div
            className="mt-3 text-[13px] leading-[140%] font-light"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          <div className="mt-[18px] flex justify-center">
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <ToyotaButton
                variant="outline"
                className="min-h-[43px]! w-[207px] min-w-auto! border-primary text-[14px]! font-light"
              >
                <span className="flex items-center gap-2">
                  <span dangerouslySetInnerHTML={{ __html: directionsText }} />
                  <ExternalLinkIcon className="size-[14px]" />
                </span>
              </ToyotaButton>
            </a>
          </div>
        </div>
      </ToyotaBox>
    </div>
  );
}
