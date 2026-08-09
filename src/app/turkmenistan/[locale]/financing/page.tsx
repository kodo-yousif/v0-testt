import { setRequestLocale } from 'next-intl/server';
import NationalHero from '@/components/sections/banners/national-hero';
import SplitPhotoCards from '@/components/sections/contents/split-photo-cards';
import SteppedIconCards from '@/components/sections/contents/stepped-icon-cards';
import FinanceCalculator from '@/components/sections/forms/finance-calculator';
import TimelinePhotoFormBanner from '@/components/sections/forms/timeline-photo-form-banner';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createTenantPageMetadata('turkmenistan', meta);

/** Scrim for this page's hero photo — top gradient on mobile, top + left on desktop. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute top-0 left-0 -z-10 h-full w-full bg-linear-to-b from-black/50 to-black/10 sm:hidden" />
    <div className="absolute inset-x-0 top-0 -z-10 hidden h-[70%] bg-linear-to-b from-black/80 to-transparent sm:block" />
    <div className="absolute inset-y-0 left-0 -z-10 hidden w-[40%] bg-linear-to-r from-black/20 from-29% via-black/22 via-91% to-transparent sm:block" />
  </>
);

export default async function TurkmenistanFinancingPage({
  params,
}: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as 'ru');

  const t = content[locale as keyof typeof content] ?? content.ru;

  return (
    <main>
      <NationalHero {...t.hero} variant="line-led" overlays={HERO_OVERLAYS} />
      <SteppedIconCards {...t.banks} />
      <FinanceCalculator {...t.calculator} />
      <SplitPhotoCards {...t.insurance} />
      <TimelinePhotoFormBanner {...t.tradeIn} />
    </main>
  );
}
