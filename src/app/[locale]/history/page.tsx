import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import HeroBanner from '@/components/sections/banners/hero-banner';
import AlternatingImageText from '@/components/sections/contents/alternating-image-text';
import HistoryCarousel from '@/components/sections/sliders/history-carousel';
import MarqueeGallery from '@/components/sections/sliders/marquee-gallery';
import ExpandingHorizons from '@/components/sections/sliders/expanding-horizons';
import QuoteBlock from '@/components/sections/contents/quote-block';
import ImageBannerCta from '@/components/sections/contents/image-banner-cta';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('history', meta);

/** Scrim for this page's hero photo — a flat wash plus a top gradient on desktop, top only on mobile. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute top-0 left-0 -z-10 hidden h-full w-full bg-black/30 sm:block" />
    <div className="absolute top-0 left-0 -z-10 hidden h-[40%] w-full bg-linear-to-b from-black/50 to-transparent sm:block" />
    <div className="absolute top-0 left-0 -z-10 h-[60%] w-full bg-linear-to-b from-black/40 to-transparent sm:hidden" />
  </>
);

export default async function HistoryPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  return (
    <main>
      <HeroBanner {...t.hero} overlays={HERO_OVERLAYS} />
      <AlternatingImageText {...t.story} />
      <HistoryCarousel {...t.timeline} locale={locale as Locale} />
      <MarqueeGallery {...t.pride} locale={locale as Locale} />
      <ExpandingHorizons {...t.expandingHorizons} />
      <QuoteBlock {...t.director} />
      <ImageBannerCta {...t.forward} />
    </main>
  );
}
