'use client';

import { LOCALES } from '@/lib/configs';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useTransition } from 'react';
import { useParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import CustomImage from '../../general/custom-image';
import { Locale } from 'next-intl';

export default function MobileLanguageSelector({
  activeLocale,
  locales = LOCALES,
}: {
  activeLocale: string;
  /** Overrides the default TCA locale set — for tenant sites with a different locale list. */
  locales?: readonly Locale[];
}) {
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function selectLocale(newLocale: Locale) {
    if (newLocale === activeLocale) return;

    // Read at click time — `useSearchParams()` would opt static pages out of
    // prerendering, and the handler only ever runs in the browser.
    const query = window.location.search.replace(/^\?/, '');
    const fullPath = query ? `${pathname}?${query}` : pathname;

    startTransition(() => {
      router.replace(
        // @ts-expect-error -- TypeScript will validate that only known `params`
        { pathname: fullPath, params },
        { locale: newLocale }
      );
    });
  }

  return (
    <div className="flex gap-4">
      {locales.map(locale => (
        <button
          key={locale}
          disabled={isPending || locale === activeLocale}
          onClick={() => selectLocale(locale)}
          className={cn(
            'flex cursor-pointer items-center gap-1 text-base font-light text-white/32 uppercase transition duration-500 enabled:hover:text-white',
            {
              'border-b-2 border-white! **:text-white!':
                locale === activeLocale,
            }
          )}
        >
          <CustomImage
            StaticIImage
            alt={`${locale} flag`}
            src={`/general-use/${locale}-flag.avif`}
            className={cn('h-[13.5px] w-5', {
              grayscale: locale !== activeLocale,
            })}
          />
          <span className="-translate-y-0.5 text-[16px]! uppercase">
            {locale}
          </span>
        </button>
      ))}
    </div>
  );
}
