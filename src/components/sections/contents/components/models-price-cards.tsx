'use client';
import { useTranslations } from 'next-intl';
import { LearnMoreItem } from '../models-detail-price';
import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import { MapPinIcon } from 'lucide-react';
import ToyotaButton from '@/components/general/toyota-button';
import { useCarModels } from '@/contexts/cms-data-context';
import { useSearchParams } from 'next/navigation';
import { MODEL_QUERY_PARAM_KEY, paths } from '@/store/static-variables';
import { Link, usePathname } from '@/i18n/navigation';
import { VehicleModel } from '@/lib/cms/types';

type Props = {
  items: LearnMoreItem[];
};
export default function ModelsPriceCards({ items }: Props) {
  const t = useTranslations('General');

  const { models } = useCarModels();

  const searchParams = useSearchParams();
  const path = usePathname();
  const selectedModelId = searchParams.get(MODEL_QUERY_PARAM_KEY) || '';

  let images: string[] = [];

  const selectedModel = (models.find(model => model?.id === selectedModelId) ||
    {}) as VehicleModel;

  try {
    if (path === paths.models) {
      if (selectedModel?.additionalImages?.length) {
        selectedModel?.additionalImages?.forEach(photo => {
          if (photo?.Url) images.push(photo?.Url);
        });
      }
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    images = [];
  }

  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-16 md:flex-row md:gap-3 xl:gap-16">
      {items.map((country, idx) => (
        <div
          key={country.title + idx}
          className="flex w-full flex-col justify-center bg-white shadow-[1.36px_24.45px_38.3px_0px_rgba(56,56,56,0.17)] xl:shadow-[0.93px_16.66px_26.09px_0px_rgba(56,56,56,0.17)]"
        >
          <div className="relative mb-1.5 aspect-464/189 w-full shrink-0 overflow-hidden">
            <CustomImage
              StaticIImage={!images?.[idx]}
              src={images?.[idx] || country.image}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <ToyotaBox className="flex-1 shadow-none! [&_.belt]:h-1.5">
            <div className="flex h-full flex-col justify-between px-4 pt-1 pb-6 md:pt-2 xl:px-14 xl:pb-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3.5 text-[26px] md:gap-2 md:text-[20px] lg:gap-3.5 lg:text-[28px]">
                    <MapPinIcon className="size-6 translate-y-1 md:size-4.5 lg:size-6" />
                    <span dangerouslySetInnerHTML={{ __html: country.title }} />
                  </div>
                  <CustomImage
                    StaticIImage
                    src={country.icon}
                    className="h-auto w-9.75 md:w-6.25 lg:w-9.75"
                  />
                </div>
                <div
                  className="mt-3.5 hidden text-[14px] font-light text-[#8f8f8f] md:block"
                  dangerouslySetInnerHTML={{ __html: country.subTitle }}
                />
                {!!selectedModel?.[
                  `${country?.title?.toLowerCase()}PriceDescription` as keyof VehicleModel
                ] && (
                  <p
                    className="paragraph mt-3.25 mb-3 hidden text-[15px]! whitespace-pre-line md:block"
                    dangerouslySetInnerHTML={{
                      __html: String(
                        selectedModel?.[
                          `${country?.title?.toLowerCase()}PriceDescription` as keyof VehicleModel
                        ] || ''
                      ),
                    }}
                  />
                )}
              </div>
              <div className="mt-5 flex justify-center overflow-hidden md:mt-8">
                <Link
                  href={country.url}
                  className="mx-auto w-full max-w-55! md:max-w-61.5!"
                >
                  <ToyotaButton
                    variant="outline"
                    text={t('readMore')}
                    className="w-full! min-w-0! flex-1 border-primary px-0! text-[15px]! font-light md:min-w-0! md:text-[16px]!"
                  />
                </Link>
              </div>
            </div>
          </ToyotaBox>
        </div>
      ))}
    </div>
  );
}
