'use client';

import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';
import { Link } from '@/i18n/navigation';
import { getImageUrl } from '@/lib/cms/general';
import { CompanyBranch } from '@/lib/cms/types';
import { cn } from '@/lib/utils';
import { paths } from '@/store/static-variables';
import { ExternalLinkIcon, MapPinIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

const flags = {
  UZ: '/general-use/uz-flag.avif',
  TM: '/general-use/tur-flag.avif',
  TJ: '/general-use/taj-flag.avif',
};

export default function BranchCard({
  branch,
  className,
}: {
  branch: CompanyBranch;
  className?: string;
}) {
  const t = useTranslations('General');

  return (
    <div
      style={{ background: 'white', backgroundColor: 'white' }}
      className={cn(
        'flex h-full flex-col bg-white shadow-[-6px_7px_23.6px_0_rgba(56,56,56,0.17)]! sm:shadow-[0.93px_16.66px_26.09px_0_rgba(56,56,56,0.17)]!',
        className
      )}
    >
      <div className="hidden aspect-464/190 w-full overflow-hidden sm:block">
        <CustomImage src={getImageUrl(branch)} />
      </div>

      <div className="hidden h-1 w-full shrink-0 bg-white sm:block" />
      <ToyotaBox className="flex-1 shadow-none! [&_.belt]:h-[6px]">
        <div className="content-box flex h-full items-center gap-4 pt-5 pr-[17px] pb-[15px] pl-5 xl:pt-[15px] xl:pr-[37px] xl:pb-[30px] xl:pl-[45px]">
          <div className="flex h-full flex-[55%] flex-col justify-between md:flex-1">
            <div>
              <div className="flex items-center gap-2 sm:items-start sm:justify-between sm:gap-4">
                <div
                  className="hidden text-[28px] sm:block"
                  dangerouslySetInnerHTML={{ __html: branch?.Name || '' }}
                />

                <div className="h-[19px] w-7 sm:mt-3 sm:h-[25px] sm:w-[39px]">
                  <CustomImage
                    StaticIImage={!branch?.CountryFlag?.[0]?.Url}
                    className="aspect-39/25 shrink-0"
                    src={
                      branch?.CountryFlag?.[0]?.Url ||
                      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                      // @ts-ignore
                      flags[branch?.CountryIntegrationId || '']
                    }
                  />
                </div>
                <MapPinIcon className="size-5 sm:hidden" />
              </div>
              <div
                className="mt-2 text-[16px] sm:hidden"
                dangerouslySetInnerHTML={{
                  __html: branch?.Name || '',
                }}
              />

              <div className="my-2 hidden items-center gap-1 font-light text-[#8f8f8f] sm:flex">
                <MapPinIcon className="hidden size-[14px] sm:block" />
                <span
                  dangerouslySetInnerHTML={{ __html: branch?.CityName || '' }}
                />
              </div>
              <p
                className="mt-3 hidden text-[15px]! font-light sm:block"
                dangerouslySetInnerHTML={{
                  __html: branch?.Description || '',
                }}
              />
            </div>

            <Link
              className="mx-auto w-full sm:w-[246px]"
              href={branch?.CompanyWebsite || paths.soon}
            >
              <ToyotaButton
                variant="outline"
                className="mt-[13px] w-full min-w-auto! border-primary text-[15px]! sm:mx-auto sm:mt-9 sm:max-w-[246px] sm:text-[16px]!"
              >
                <div className="flex items-center gap-2">
                  {t('Visit Site')}{' '}
                  <ExternalLinkIcon className="hidden size-[14px] sm:block" />
                </div>
              </ToyotaButton>
            </Link>
          </div>
          <div className="flex h-full flex-[45%] items-center justify-center sm:hidden">
            <CustomImage className="size-full" src={getImageUrl(branch)} />
          </div>
        </div>
      </ToyotaBox>
    </div>
  );
}
