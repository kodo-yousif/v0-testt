'use client';

import CustomImage from '@/components/general/custom-image';
import { countriesData } from '../country-map';
import InfoBox from './country-map-info-box';
import { cn } from '@/lib/utils';
import ToyotaButton from '@/components/general/toyota-button';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';

export default function CountryMapMobile({ ctas }: { ctas: CtaData[] }) {
  const t = useTranslations('General');

  const router = useRouter();

  return (
    <div className="mt-8 flex flex-col gap-14 sm:mt-16 sm:gap-20 lg:hidden">
      {countriesData.map((country, idx) => (
        <div key={country.name}>
          <CustomImage
            StaticIImage
            src={country.image}
            className="mx-auto aspect-420/300 h-auto w-[80%] *:object-contain"
          />
          <div
            className={cn('flex items-end justify-center gap-4 sm:gap-6', {
              '-mt-5': country.name !== 'Tajikistan',
            })}
          >
            <InfoBox
              data={[...country.data]}
              flag={country.flag}
              country={country.name}
              cta={ctas?.[idx]}
              buttonText={t('visit the website')}
            />
            {ctas?.[idx] ? (
              <CtaButton
                className="w-full max-w-61.5 min-w-auto! flex-1 shrink"
                cta={ctas[idx]}
              >
                <ToyotaButton
                  variant="outline"
                  text={t('dealer learn more')}
                  className="w-full max-w-61.5 min-w-auto! flex-1 shrink px-4 text-[15px] font-light"
                />
              </CtaButton>
            ) : (
              <ToyotaButton
                variant="outline"
                text={t('dealer learn more')}
                onClick={() => router.push('/soon')}
                className="max-w-61.5 min-w-auto! flex-1 shrink px-4 text-[15px] font-light"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
