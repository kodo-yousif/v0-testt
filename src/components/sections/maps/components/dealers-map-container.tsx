/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { MD_BREAKPOINT } from '@/lib/configs';
import { useEffect, useMemo, useRef, useState } from 'react';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';

import dynamic from 'next/dynamic';
import { CompanyBranch } from '@/lib/cms/types';
import BranchList from './dealer-branch-list';
import { useTranslations } from 'next-intl';
import ActionButton from '@/components/sections/components/action-button';

const MapContainer = dynamic(() => import('./leaflet-map'), {
  ssr: false,
});

export default function DealersMapContainer({
  branches,
  countries,
}: {
  branches: CompanyBranch[];
  countries: Record<string, CompanyBranch[]>;
}) {
  const t = useTranslations();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);

  const isMobile = useIsMobile(MD_BREAKPOINT);
  const [selectedCountry, setSelectedCountry] = useState(
    Object.keys(countries)[0]
  );
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    countries[selectedCountry][0]?.ID
  );

  useEffect(() => {
    if (!mapRef.current) return;

    const branchesForCountry = countries[selectedCountry] || [];
    const branchesWithCoords = branchesForCountry.filter(
      branch =>
        branch.Latitude &&
        branch.Longitude &&
        !isNaN(Number(branch.Latitude)) &&
        !isNaN(Number(branch.Longitude))
    );

    if (branchesWithCoords.length === 0) return;

    const latLngs = branchesWithCoords.map(branch => [
      Number(branch.Latitude),
      Number(branch.Longitude),
    ]);

    // @ts-ignore
    if (latLngs.length === 1) {
      const [lat, lng] = latLngs[0];
      mapRef.current.flyTo([lat, lng], 13, {
        animate: true,
        duration: 1.1,
        easeLinearity: 0.25,
      });
    } else if (latLngs.length > 1) {
      // @ts-ignore
      const bounds = window.L.latLngBounds(latLngs);
      // @ts-ignore
      mapRef.current.flyToBounds(bounds, {
        padding: [60, 60],
        animate: true,
        duration: 1.1,
        easeLinearity: 0.25,
      });
    }
  }, [selectedCountry, countries]);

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
    <div
      className={cn(
        'md:ga-10 container mt-8 grid w-full grid-cols-1 gap-8 md:grid-cols-[48fr_52fr] lg:grid-cols-[60fr_40fr] xl:gap-15 [&_.leaflet-container]:z-0',
        {
          'standard-padding': !isMobile,
        }
      )}
    >
      <div className="aspect-440/321 w-full shrink-0 overflow-hidden md:aspect-auto md:size-full md:shadow-[0.93px_16.66px_26.09px_rgba(0,0,0,0.14)]">
        <MapContainer
          ref={mapRef}
          branches={branches}
          selectedBranchId={selectedBranchId}
        />
      </div>

      <div
        className={cn({
          'standard-padding': isMobile,
        })}
      >
        <ToyotaBox className="relative pt-6 pb-14 shadow-[0.58px_10.51px_16.46px_0_rgba(56,56,56,0.17)] md:h-full md:shadow-[0.93px_16.66px_26.09px_rgba(56,56,56,0.17)] xl:pt-[50px] [&_.belt]:h-[5px] xl:[&_.belt]:h-[7px]">
          <div className="flex flex-col items-center xl:px-[2.5vw]">
            <h2
              className="w-full text-center text-[20px] font-semibold uppercase xl:text-left! xl:text-[32px]"
              dangerouslySetInnerHTML={{ __html: t('General.Dealerships') }}
            />
            <div className="mt-5 flex w-full px-1.5 xl:mt-6 xl:px-0">
              {(sortedCountries || []).map(key => (
                <ToyotaButton
                  key={key}
                  text={key}
                  noHoverStyle
                  disableAnimation
                  variant="outline"
                  onClick={() => {
                    setSelectedCountry(key);
                    setSelectedBranchId(countries[key][0]?.ID);
                  }}
                  className={cn(
                    'min-w-auto! flex-1 px-0 text-[14px]! font-light! capitalize shadow-none! transition-none! xl:border-none! xl:text-[20px]! xl:text-black/24',
                    {
                      'border-primary bg-primary! font-bold! text-white!':
                        key === selectedCountry,
                    }
                  )}
                />
              ))}
            </div>
            <div className="mt-5 w-full px-9 xl:mt-8 xl:px-0">
              <div className="w-full border-t border-[#a9a9a9]">
                <div className="grid overflow-hidden">
                  {Object.entries(countries).map(
                    ([countryKey, countryValue]) => (
                      <div
                        key={countryKey}
                        className={cn('col-start-1 row-start-1', {
                          'pointer-events-none opacity-0 *:pointer-events-none':
                            selectedCountry !== countryKey,
                        })}
                      >
                        <BranchList
                          branches={countryValue}
                          selectedCountry={selectedCountry}
                          onSelectBranch={setSelectedBranchId}
                        />
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
            <ActionButton
              action="contactUs"
              modalTitle={t('Forms.Get Consultation')}
              modalButtonText={t('Forms.Request a Call')}
              text={t('Forms.Dealers Map Request a Call')}
              className="mxs-auto mt-16 text-[16px]! font-light"
              extraPayload={{ companyBranchId: selectedBranchId }}
            />
          </div>
        </ToyotaBox>
      </div>
    </div>
  );
}
