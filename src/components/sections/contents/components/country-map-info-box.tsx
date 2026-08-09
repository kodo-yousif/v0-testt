'use client';

import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';

export default function InfoBox({
  id,
  ref,
  data,
  flag,
  cta,
  country,
  buttonText,
}: {
  id?: string;
  flag: string;
  data: number[];
  country: string;
  buttonText: string;
  cta?: CtaData;
  ref?: React.RefObject<HTMLDivElement>;
}) {
  const t = useTranslations();
  const router = useRouter();

  const datas = {
    [t('Static.Models')]: data[0],
    [t('Static.Dealers')]: data[1],
    [t('Static.Service Centers')]: data[2],
  };

  return (
    <ToyotaBox
      id={id}
      ref={ref}
      className="max-w-62.5 flex-[60%] origin-bottom-right shadow-[0.29px_5.23px_8.2px_0_rgba(56,56,56,0.17)]! lg:w-87.5! lg:max-w-87.5 lg:flex-1 lg:shadow-[0.67px_12.08px_18.92px_0_rgba(56,56,56,0.17)]! [&_.belt]:h-1 lg:[&_.belt]:h-1.25"
    >
      <div className="px-4 py-3 lg:px-7 lg:py-7">
        <div className="flex items-center gap-2 lg:hidden">
          <CustomImage StaticIImage src={flag} className="h-3.5 w-5.25" />
          <div
            className="text-[14px]"
            dangerouslySetInnerHTML={{ __html: country }}
          />
        </div>
        <div className="relative mt-2 flex gap-2 lg:mt-0 lg:gap-4">
          {Object.entries(datas).map(([label, value], idx) => (
            <div key={label + idx} className="relative flex flex-1 flex-col">
              <div className="w-full text-center text-[20px] font-light lg:text-[36px]">
                {idx !== 0 && (
                  <div className="absolute top-[50%] left-0 h-[60%] w-px -translate-x-1 -translate-y-1/2 bg-[#B7B7B7] lg:top-[62%] lg:h-[60%] lg:w-0.5 lg:-translate-x-2 lg:bg-black" />
                )}
                <span dangerouslySetInnerHTML={{ __html: String(value) }} />
              </div>
              <div
                className="w-full translate-y-[20%] text-center text-[10px] font-light text-black/58 lg:-mt-2 lg:translate-y-0 lg:text-[18px]"
                dangerouslySetInnerHTML={{ __html: label }}
              />
            </div>
          ))}
        </div>
        <div className="mt-6 hidden justify-center lg:flex">
          {cta ? (
            <CtaButton cta={cta}>
              <ToyotaButton text={buttonText} />
            </CtaButton>
          ) : (
            <ToyotaButton
              text={buttonText}
              onClick={() => router.push('/soon')}
            />
          )}
        </div>
      </div>
    </ToyotaBox>
  );
}
