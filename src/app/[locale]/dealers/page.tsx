import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import HeroBanner from '@/components/sections/banners/hero-banner';
import CountryMap from '@/components/sections/contents/country-map';
import DealersMap from '@/components/sections/maps/dealers-map';
import DealersList from '@/components/sections/collections/dealers-list';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('dealers', meta);

/** Scrim for this page's hero photo — a flat wash plus a top gradient on desktop, top only on mobile. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute top-0 left-0 -z-10 hidden h-full w-full bg-black/30 sm:block" />
    <div className="absolute top-0 left-0 -z-10 hidden h-[40%] w-full bg-linear-to-b from-black/50 to-transparent sm:block" />
    <div className="absolute top-0 left-0 -z-10 h-[60%] w-full bg-linear-to-b from-black/40 to-transparent sm:hidden" />
  </>
);

export default async function DealersPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  return (
    <main>
      <HeroBanner {...t.hero} overlays={HERO_OVERLAYS} />
      <CountryMap {...t.countryMap} />
      <DealersMap {...t.findMap} />
      <DealersList {...t.list} />
    </main>
  );
}
