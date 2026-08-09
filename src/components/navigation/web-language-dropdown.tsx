'use client';

import LanguageSelector from './LanguageSelector';
import { GlobeIcon } from 'lucide-react';
import { Separator } from '../ui/separator';
import { cn } from '@/lib/utils';
import { Suspense } from 'react';
import { Locale } from 'next-intl';
import { useBlackNavigation } from '@/store/use-black-navigation';
import ToyotaDropdown from '../general/toyota-dropdown';

type WebLanguageDropdownProps = {
  locale: Locale;
  /** Overrides the default TCA locale set — for tenant sites with a different locale list. */
  locales?: readonly Locale[];
};

export default function WebLanguageDropdown({
  locale,
  locales,
}: WebLanguageDropdownProps) {
  const { isBlackNavigation } = useBlackNavigation();
  return (
    <ToyotaDropdown
      gap={0}
      closeOnWindowScroll
      position="bottom-end"
      triggerOnClick
      trigger={
        <button
          className={cn(
            'hidden cursor-pointer items-center gap-1.5 px-1.5 py-1.5 lg:flex',
            {
              'text-black': isBlackNavigation(),
            }
          )}
        >
          <div className="flex w-5 translate-y-px flex-col gap-[5px]">
            <GlobeIcon className="size-5" />
            <Separator
              className={cn('mx-auto h-px w-[19px]! rounded-2xl bg-white', {
                'bg-black': isBlackNavigation(),
              })}
            />
          </div>
          <div className="text-[14px] font-light uppercase">{locale}</div>
        </button>
      }
      dropdown={
        <div className="bg-card-gradient hidden w-fit! gap-3 px-3 py-[11px] md:flex">
          <Suspense fallback={null}>
            <LanguageSelector activeLocale={locale} locales={locales} />
          </Suspense>
        </div>
      }
    />
  );
}
