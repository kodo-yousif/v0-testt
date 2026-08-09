import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';
import formatHours from '@/lib/format-hours';
import { MapPinIcon } from 'lucide-react';
import { ReactElement } from 'react';
import getCompanyBranches from '@/lib/cms/get-branches';
import { getLocale, getTranslations } from 'next-intl/server';
import { cn } from '@/lib/utils';
import ActionButton from '@/components/sections/components/action-button';
import { SectionBaseProps } from '@/types/section';

function InfoRow({
  name,
  value,
}: {
  name: string;
  value?: string | ReactElement | null;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#a9a9a9] py-1.5 text-[15px] lg:py-2.5 lg:text-[18px]">
      <span
        className="text-black/50"
        dangerouslySetInnerHTML={{ __html: name + ':' }}
      />
      {typeof value === 'string' ? (
        <span
          className="w-fit text-right leading-tight font-light text-black/80"
          dangerouslySetInnerHTML={{ __html: value || '' }}
        />
      ) : (
        value
      )}
    </div>
  );
}

export type ContactDetailsProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
};

export default async function ContactDetails({
  id,
  title,
  description,
  image,
}: ContactDetailsProps) {
  const { branches } = await getCompanyBranches(
    'SupplierOrServiceProvider',
    await getLocale()
  );

  const [branch] = branches;

  if (!branch) return null;

  const t = await getTranslations('ContactsPage');

  let flag: boolean | string = false;

  if (Array.isArray(branch?.RegionFlag) && !!branch?.RegionFlag?.length)
    flag = branch?.RegionFlag[0]?.Url || '';

  if (Array.isArray(branch?.CountryFlag) && !!branch?.CountryFlag?.length)
    flag = branch?.CountryFlag[0]?.Url || '';

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />

      <div className="md grid grid-cols-1 flex-col items-start gap-[14px] py-6 md:grid-cols-[0.4fr_0.6fr] lg:gap-15 xl:grid-cols-[0.6fr_0.4fr]">
        <CustomImage
          src={image}
          className="aspect-390/233 w-full shrink-0 shadow-[0.64px_9.94px_14.03px_0_rgba(0,0,0,0.14)] md:aspect-auto md:size-full md:w-full lg:shadow-[1.45px_22.32px_31.51px_0_rgba(0,0,0,0.14)]"
        />
        <ToyotaBox className="h-full shrink-0 px-4! pt-6! pb-10! shadow-[0.58px_10.51px_16.46px_0_rgba(56,56,56,0.17)] lg:p-[50px]! lg:shadow-[0.85px_15.27px_23.92px_0_rgba(56,56,56,0.17)] [&_.belt]:h-[5px] lg:[&_.belt]:h-[5.55px]">
          <div className="flex h-full flex-col justify-between gap-4">
            <div>
              <div
                className="text-center text-[24px] font-semibold tracking-widest! uppercase lg:text-[28px] 2xl:text-[31px]"
                dangerouslySetInnerHTML={{
                  __html: 'TOYOTA CENTRAL ASIA',
                }}
              />
              <div className="flex items-center justify-between gap-2 border-b border-[#a9a9a9] py-4 font-light text-[#8f8f8f] lg:mt-2.5 lg:py-2.5 lg:text-[18px]">
                <div className="flex items-center gap-4">
                  <MapPinIcon className="size-3.5 lg:mt-0.5 lg:size-[20px]" />
                  <div>
                    {branch?.CityName}{' '}
                    {branch?.RegionName && `(${branch.RegionName})`}
                  </div>
                </div>
                <CustomImage
                  src={flag || ''}
                  className={cn(
                    'h-[20.57px] w-[31.35px] lg:h-[27.76px] lg:w-[42.3px]',
                    {
                      'pointer-events-none opacity-0': !flag,
                    }
                  )}
                />
              </div>
              <InfoRow name={t('Address')} value={branch?.Address} />
              <InfoRow name={t('Phone')} value="1867" />
              <InfoRow name={t('Email')} value={branch?.Email} />
              <InfoRow
                name={t('Working Hours')}
                value={
                  <div
                    className="text-right leading-tight font-light text-black/80 [&_span]:text-[18px] [&_span]:font-normal [&_span]:text-primary lg:[&_span]:text-[20px]"
                    dangerouslySetInnerHTML={{
                      __html: formatHours(branch?.WorkingHours),
                    }}
                  />
                }
              />
            </div>
            <ActionButton
              action="contactUs"
              modalTitle={t('Get in Touch')}
              modalButtonText={t('Send Message')}
            >
              <ToyotaButton className="mx-auto mt-10 w-full max-w-[246px] min-w-auto! text-[16px]!">
                <div className="flex items-center gap-2">
                  {t('Get in Touch')}
                </div>
              </ToyotaButton>
            </ActionButton>
          </div>
        </ToyotaBox>
      </div>
    </section>
  );
}
