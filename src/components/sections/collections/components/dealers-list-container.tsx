'use client';

import ToyotaButton from '@/components/general/toyota-button';
import { CompanyBranch } from '@/lib/cms/types';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import BranchCard from './branch-card';

const ALL_KEY = 'All countries';

export default function DealersListContainer({
  branches,
  countries,
}: {
  description: string;
  branches: CompanyBranch[];
  countries: Record<string, CompanyBranch[]>;
}) {
  const t = useTranslations('General');
  const [selectedCountry, setSelectedCountry] = useState<string>(ALL_KEY);

  const sortedCountries = useMemo(
    () =>
      Object.keys(countries).sort((a, b) => {
        const orderA =
          countries[a]?.[0]?.CountryDisplayOrder ?? Number.MAX_SAFE_INTEGER;
        const orderB =
          countries[b]?.[0]?.CountryDisplayOrder ?? Number.MAX_SAFE_INTEGER;

        return orderA - orderB;
      }),
    [countries]
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-x-2.5 gap-y-3.5 pt-5 md:grid-cols-4 md:pt-8">
        <ToyotaButton
          noHoverStyle
          disableAnimation
          text={t('All countries')}
          onClick={() => setSelectedCountry(ALL_KEY)}
          className={cn('min-w-auto! px-0 text-[14px]! capitalize', {
            'font-light': selectedCountry !== ALL_KEY,
          })}
          variant={selectedCountry === ALL_KEY ? 'primary' : 'outline'}
        />
        {(sortedCountries || []).map(country => (
          <ToyotaButton
            noHoverStyle
            key={country}
            text={country}
            disableAnimation
            onClick={() => setSelectedCountry(country)}
            className={cn('min-w-auto! px-0 text-[14px]! capitalize', {
              'font-light': selectedCountry !== country,
            })}
            variant={selectedCountry === country ? 'primary' : 'outline'}
          />
        ))}
      </div>

      <div className="mt-[35px] grid grid-cols-1 gap-3.5 pb-10 sm:grid-cols-2 md:gap-7 lg:grid-cols-3 lg:gap-10 xl:gap-[63px]">
        {(selectedCountry === ALL_KEY
          ? branches
          : countries[selectedCountry]
        ).map(branch => (
          <BranchCard branch={branch} key={branch?.ID || ''} />
        ))}
      </div>
    </>
  );
}
