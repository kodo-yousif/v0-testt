import { setRequestLocale } from 'next-intl/server';
import ServiceHero from '@/components/sections/banners/service-hero';
import MosaicCards from '@/components/sections/contents/mosaic-cards';
import NumberedFeatureList from '@/components/sections/contents/numbered-feature-list';
import NumberedStepsForm from '@/components/sections/forms/numbered-steps-form';
import MileageTimeline from '@/components/sections/sliders/mileage-timeline';
import SscLookup from '@/components/sections/forms/ssc-lookup';
import PhotoIconCards from '@/components/sections/contents/photo-icon-cards';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createTenantPageMetadata('turkmenistan', meta);

/** Scrim for this page's hero photo. The top gradient keeps the nav and eyebrow
    legible; the left one carries the title, highlights and CTAs (which run to
    ~55% of the height) over the bright workshop. Both fall off so the rest of
    the shot stays clear. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute inset-x-0 top-0 -z-10 h-full bg-linear-to-b from-black/90 to-black/15 sm:hidden" />
    <div className="absolute inset-x-0 top-0 -z-10 hidden h-full bg-linear-to-b from-black/90 to-black/20 sm:block" />
  </>
);

export default async function TurkmenistanServicePage({
  params,
}: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as 'ru');

  const t = content[locale as keyof typeof content] ?? content.ru;

  return (
    <main>
      <ServiceHero {...t.hero} overlays={HERO_OVERLAYS} />
      <MosaicCards {...t.services} />
      <NumberedFeatureList {...t.why} />
      <NumberedStepsForm {...t.booking} />
      <MileageTimeline {...t.mileage} />
      {/* the hero owns the page's h1, so the lookup title drops to h2 */}
      <SscLookup {...t.lookup} titleAs="h2" wideForm />
      <PhotoIconCards {...t.warranty} />
    </main>
  );
}
