'use client';

import { LOCALES } from '@/lib/configs';
import { usePathname, useRouter } from '@/i18n/navigation';
import { Fragment, useTransition } from 'react';
import { useParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import CustomImage from '../general/custom-image';
import { Locale } from 'next-intl';

export default function LanguageSelector({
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
    <Fragment>
      {locales.map(locale => (
        <button
          key={locale}
          disabled={isPending || locale === activeLocale}
          onClick={() => selectLocale(locale)}
          className={cn(
            'flex cursor-pointer items-center gap-[5px] text-white/32 uppercase transition duration-500 enabled:hover:text-white',
            { 'border-b text-white': locale === activeLocale }
          )}
        >
          <CustomImage
            StaticIImage
            alt={`${locale} flag`}
            className="h-3 w-[18px]"
            src={`/general-use/${locale}-flag.avif`}
          />
          <span className="text-[14px] font-light uppercase">{locale}</span>
        </button>
      ))}
    </Fragment>
  );
}
