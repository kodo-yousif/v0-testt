import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';
import { ExternalLinkIcon, MapPinIcon } from 'lucide-react';

export type DealerDetail = {
  label: string;
  value: string;
  /** Optional link for the value — `tel:` for phones, `mailto:` for emails. */
  href?: string;
};

export type DealerDetailsPanelProps = {
  title: string;
  city: string;
  flag: string;
  flagAlt: string;
  details: DealerDetail[];
  /** Google Maps directions link, built from the dealer's coordinates. */
  directionsUrl: string;
  directionsText: string;
};

const HOUR_PATTERN = /\b(\d{1,2}):(\d{2})\b/g;

/**
 * Marks the hour of every "HH:MM" so the row can colour it red. `formatHours`
 * (src/lib) does the same for the main site but strips the leading zero — the
 * design keeps it ("09:00 — 20:00"), so the hour is passed through as written.
 * The marker is a class, not a bare `<span>`, so the rule can't reach the
 * wrapper element the value itself is rendered into.
 */
const highlightHours = (value: string) =>
  value.replace(HOUR_PATTERN, '<span class="hour">$1</span>:$2');

const valueClasses =
  'text-right text-[14px] font-light [&_.hour]:text-[16px] [&_.hour]:text-primary lg:text-[19px] lg:[&_.hour]:text-[22px]';

/**
 * The dealer's contact card: country line with its flag, a label/value list of
 * address, phone, email and opening hours, and a directions button.
 */
export default function DealerDetailsPanel({
  title,
  city,
  flag,
  flagAlt,
  details,
  directionsUrl,
  directionsText,
}: DealerDetailsPanelProps) {
  return (
    <ToyotaBox className="shadow-[0.58px_10.51px_16.46px_0_rgba(56,56,56,0.17)] lg:h-full lg:shadow-[0.93px_16.66px_26.09px_rgba(56,56,56,0.17)] [&_.belt]:h-[5px] lg:[&_.belt]:h-[7px]">
      <div className="flex h-full flex-col px-[26px] pt-[26px] pb-8 lg:px-[46px] lg:pt-[45px] lg:pb-[45px]">
        <h3
          className="text-center text-[20px] font-semibold uppercase lg:text-left lg:text-[30px]"
          dangerouslySetInnerHTML={{ __html: title }}
        />

        <div className="mt-[26px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[14px] font-light text-[#8f8f8f] lg:text-[19px]">
            <MapPinIcon className="size-[16px] shrink-0 lg:size-[20px]" />
            <span dangerouslySetInnerHTML={{ __html: city }} />
          </div>
          <CustomImage
            StaticIImage
            src={flag}
            alt={flagAlt}
            className="aspect-43/28 w-[39px] shrink-0 lg:w-12"
          />
        </div>

        <dl className="mt-[18px] border-t border-[#d9d9d9] lg:mt-[22px]">
          {details.map(detail => (
            <div
              key={detail.label}
              className="flex items-start justify-between gap-6 border-b border-[#d9d9d9] py-[11px] lg:py-[13px]"
            >
              <dt
                className="text-[14px] font-light text-[#8f8f8f] lg:text-[19px]"
                dangerouslySetInnerHTML={{ __html: detail.label }}
              />
              <dd className={valueClasses}>
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="transition-colors hover:text-primary"
                    dangerouslySetInnerHTML={{
                      __html: highlightHours(detail.value),
                    }}
                  />
                ) : (
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightHours(detail.value),
                    }}
                  />
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex justify-center lg:mt-auto lg:pt-15">
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
            <ToyotaButton className="font-light">
              <span className="flex items-center gap-2">
                <span dangerouslySetInnerHTML={{ __html: directionsText }} />
                <ExternalLinkIcon className="size-[16px]" />
              </span>
            </ToyotaButton>
          </a>
        </div>
      </div>
    </ToyotaBox>
  );
}
