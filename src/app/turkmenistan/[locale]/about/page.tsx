import { setRequestLocale } from 'next-intl/server';
import type { Locale } from 'next-intl';
import NationalHero from '@/components/sections/banners/national-hero';
import HistoryCarousel from '@/components/sections/sliders/history-carousel';
import MarqueeGallery from '@/components/sections/sliders/marquee-gallery';
import NewsGrid from '@/components/sections/collections/news-grid';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createTenantPageMetadata('turkmenistan', meta);

/** Scrim for this page's hero photo — top gradient on mobile, top + left on desktop. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute top-0 left-0 -z-10 h-[80%] w-full bg-linear-to-b from-black/70 to-transparent sm:hidden" />
    <div className="absolute inset-x-0 top-0 -z-10 hidden h-[90%] bg-linear-to-b from-black/90 to-transparent sm:block" />
  </>
);

export default async function TurkmenistanAboutPage({
  params,
}: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as 'ru');

  const t = content[locale as keyof typeof content] ?? content.ru;

  return (
    <main>
      <NationalHero {...t.hero} variant="line-led" overlays={HERO_OVERLAYS} />
      <HistoryCarousel
        {...t.timeline}
        tenantId="turkmenistan"
        locale={locale as Locale}
      />
      <MarqueeGallery
        {...t.events}
        tenantId="turkmenistan"
        locale={locale as Locale}
      />
      <NewsGrid {...t.news} tenantId="turkmenistan" locale={locale as Locale} />
    </main>
  );
}
